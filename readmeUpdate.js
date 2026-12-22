import { readFileSync, writeFileSync } from 'node:fs';
import Parser from 'rss-parser';

const start = '<!-- BLOG-POST-LIST:START -->';
const end = '<!-- BLOG-POST-LIST:END -->';
const path = 'README.md';
const readme = readFileSync(path, 'utf8');
const from = readme.indexOf(start);
const to = readme.indexOf(end);

if (from < 0 || to <= from || from !== readme.lastIndexOf(start) || to !== readme.lastIndexOf(end)) {
    throw new Error('README 블로그 시작·종료 표시를 확인하세요.');
}

const parser = new Parser();
const feed = await parser.parseURL('https://annovation.tistory.com/rss');
const posts = feed.items.slice(0, 5).map(({ title, link }) => {
    const url = new URL(link);
    if (url.origin !== 'https://annovation.tistory.com' || !title?.trim()) {
        throw new Error('블로그 제목 또는 주소가 올바르지 않습니다.');
    }
    const label = title.trim().replace(/\s+/g, ' ')
        .replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
    const href = url.href.replaceAll('&', '&amp;').replaceAll('"', '&quot;');
    return `<p align="center">• <a href="${href}">${label}</a></p>`;
});
if (!posts.length) throw new Error('RSS에 글이 없어 기존 목록을 유지합니다.');

const newline = readme.includes('\r\n') ? '\r\n' : '\n';
const updated = readme.slice(0, from + start.length) + newline
    + posts.join(newline) + newline + readme.slice(to);
if (updated !== readme) writeFileSync(path, updated, 'utf8');
