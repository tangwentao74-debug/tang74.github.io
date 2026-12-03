#!/usr/bin/env python3
"""Idempotent post-process: run from repo root after (re)generating pages.
 - container max-width 1280 -> 1200
 - menu hover rules only on hover-capable >=768px; .open copy for touch/mobile
 - link assets/responsive.css + assets/nav.js"""
import re,glob,sys
LINK='<link rel="stylesheet" href="assets/responsive.css">'
SCR='<script src="assets/nav.js" defer></script>'
for f in sorted(glob.glob('*.html')):
    s=open(f,encoding='utf-8').read(); o=s
    s=s.replace('max-width:1280px','max-width:1200px').replace('- 1280px','- 1200px')
    if '/*mnR*/' not in s:
        out=[]
        for ln in s.split('\n'):
            if ('.mn:hover' in ln or '.mn:focus-within' in ln) and ln.lstrip().startswith('.mn'):
                sel,_,body=ln.partition('{')
                parts=[p.strip() for p in sel.split(',')]
                op=[]
                for p in parts:
                    q=p.replace('.mn:hover','.mn.open').replace('.mn:focus-within','.mn.open')
                    if q not in op: op.append(q)
                out.append('@media (hover:hover) and (min-width:768px){'+ln+'}')
                out.append(','.join(op)+'{'+body)
            else: out.append(ln)
        s='\n'.join(out).replace('<style>','<style>/*mnR*/',1)
    if LINK not in s: s=s.replace('</head>',LINK+'</head>',1)
    if SCR not in s: s=s.replace('</body>',SCR+'</body>',1)
    if f=='index.html' and 'class="mgl"' not in s:
        s=s.replace('<div style="display:flex;flex-direction:column;gap:130px;margin-top:80px">','<div class="mgl" style="display:flex;flex-direction:column;gap:130px;margin-top:80px">',1)
    if s!=o: open(f,'w',encoding='utf-8').write(s); print('patched',f)
