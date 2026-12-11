export async function copyText(text: string): Promise<boolean> {
  try {
    const area = document.createElement('textarea')
    area.value = text
    area.setAttribute('readonly', '')
    area.style.position = 'fixed'
    area.style.top = '-9999px'
    area.style.left = '-9999px'
    document.body.appendChild(area)
    area.select()
    area.setSelectionRange(0, area.value.length)
    const ok = document.execCommand('copy')
    document.body.removeChild(area)
    if (ok) return true
  } catch {
    // 继续尝试异步剪贴板
  }

  try {
    if (!navigator.clipboard?.writeText) return false
    const result = await Promise.race([
      navigator.clipboard.writeText(text).then(() => true),
      new Promise<boolean>((resolve) => window.setTimeout(() => resolve(false), 1200)),
    ])
    return result
  } catch {
    return false
  }
}
