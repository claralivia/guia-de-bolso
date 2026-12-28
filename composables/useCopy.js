export function useCopy() {
  const toast = useToast()

  return async (text) => {
    try {
      await navigator.clipboard.writeText(text)
      toast.add({ title: 'Copiado!', icon: 'i-lucide-check', color: 'success' })
    } catch {
      toast.add({ title: 'Não deu para copiar. Selecione o texto e copie.', color: 'error' })
    }
  }
}
