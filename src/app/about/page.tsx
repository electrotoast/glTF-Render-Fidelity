import fs from 'fs';
import Showdown from "showdown";
import { basePath, baseUrl } from '@/lib/paths';

export default function About() {
    const string = fs.readFileSync("./src/data/ABOUT.md", 'utf8')

    const converter = new Showdown.Converter({ tables: true });
    const text      = string.replaceAll(baseUrl, `${basePath}/`);
    const html      = converter.makeHtml(text);
    
    return <div style={{margin: "auto", maxWidth: "1900px", padding:'2em 0'}} dangerouslySetInnerHTML={{ __html: html }} />
}
