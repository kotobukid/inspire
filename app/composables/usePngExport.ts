import html2canvas from 'html2canvas'

export function usePngExport() {
    async function exportToPng(el: HTMLElement, filename = 'inspire.png') {
        el.dataset.pngExport = ''

        try {
            await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()))
            const canvas = await html2canvas(el, {
                backgroundColor: null,
                scale: 2,
                useCORS: true,
            })
            const url = canvas.toDataURL('image/png')
            const a = document.createElement('a')
            a.href = url
            a.download = filename
            a.click()
        } finally {
            delete el.dataset.pngExport
        }
    }

    return {exportToPng}
}
