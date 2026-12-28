// Acesso ao conteúdo privado no Supabase. Sem as variáveis de ambiente, o app roda só com a demonstração.
const BUCKET = 'chata-media'
const PREFIX = 'storage:'
let client

export function useRemote() {
  const { supabaseUrl, supabaseKey, privateMode } = useRuntimeConfig().public
  const store = useCourseStore()
  const enabled = Boolean(supabaseUrl && supabaseKey)

  async function getClient() {
    if (!client) {
      const { createClient } = await import('@supabase/supabase-js')
      client = createClient(supabaseUrl, supabaseKey)
    }
    return client
  }

  // Troca "storage:arquivo" por um link temporário do bucket privado.
  async function signMedia(value) {
    if (typeof value === 'string' && value.startsWith(PREFIX)) {
      const { data } = await (await getClient()).storage.from(BUCKET).createSignedUrl(value.slice(PREFIX.length), 60 * 60 * 6)
      return data?.signedUrl ?? ''
    }
    if (!value || typeof value !== 'object') return value
    const entries = await Promise.all(Object.entries(value).map(async ([key, item]) => [key, await signMedia(item)]))
    return Array.isArray(value) ? entries.map(([, item]) => item) : Object.fromEntries(entries)
  }

  async function load() {
    const supabase = await getClient()
    const { data: auth } = await supabase.auth.getSession()
    if (!auth.session) return false
    // A política de acesso (RLS) só devolve a linha da própria pessoa.
    const { data } = await supabase.from('chata_content').select('data').limit(1).maybeSingle()
    if (!data) return false
    store.setContent(await signMedia(data.data), data.data)
    return true
  }

  // Com conta, grava no banco. Na demonstração, vale só até recarregar a página.
  async function save(content) {
    if (!store.source) {
      store.setContent(content)
      return false
    }
    const supabase = await getClient()
    const { data, error } = await supabase
      .from('chata_content')
      .update({ data: content, updated_at: new Date().toISOString() })
      .not('owner', 'is', null)
      .select('id')
    if (error || !data?.length) throw new Error('Não foi possível salvar. Entre de novo e tente outra vez.')
    store.setContent(await signMedia(content), content)
    return true
  }

  async function signIn(email, password) {
    const supabase = await getClient()
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) throw new Error('E-mail ou senha não conferem.')
    if (!(await load())) {
      await supabase.auth.signOut()
      throw new Error('Essa conta ainda não tem conteúdo liberado.')
    }
    store.login(store.content.student.nickname)
  }

  async function signOut() {
    if (enabled) await (await getClient()).auth.signOut()
    if (privateMode) {
      // Recarrega no login sem limpar o conteúdo antes, para a demonstração não piscar na tela.
      store.userName = ''
      await nextTick()
      window.location.replace('/login')
      return
    }
    store.logout()
  }

  return { enabled, load, save, signIn, signOut }
}
