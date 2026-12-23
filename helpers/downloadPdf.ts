import { existsSync, mkdirSync, readFileSync } from 'fs';
import path from 'path';
import { Download, Locator, Page } from '@playwright/test';
import { PDFParse } from 'pdf-parse';

const PASTA_DOWNLOADS = path.resolve(process.cwd(), 'test-results', 'downloads');

export type PdfDownload = {
    download: Download;
    caminhoArquivo: string;
};

export async function salvarPdf(
    page: Page,
    botaoDownload: Locator,
    nomeArquivo = 'pedido.pdf',
): Promise<PdfDownload> {
    if (!existsSync(PASTA_DOWNLOADS)) {
        mkdirSync(PASTA_DOWNLOADS, { recursive: true });
    }

    const nomePdf = nomeArquivo.toLowerCase().endsWith('.pdf')
        ? nomeArquivo
        : `${nomeArquivo}.pdf`;

    const downloadPromise = page.waitForEvent('download');
    await botaoDownload.click();
    const download = await downloadPromise;

    const caminhoArquivo = path.join(PASTA_DOWNLOADS, nomePdf);
    await download.saveAs(caminhoArquivo);

    return { download, caminhoArquivo };
}

export async function lerPdf(caminhoArquivo: string): Promise<string> {
    const dadosPdf = readFileSync(caminhoArquivo);
    const parser = new PDFParse({ data: new Uint8Array(dadosPdf) });

    try {
        const resultado = await parser.getText();
        return resultado.text;
    } finally {
        await parser.destroy();
    }
}