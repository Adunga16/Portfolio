#!/usr/bin/env python3
"""Apply the readable contact section to the published React bundle."""
from pathlib import Path
root=Path(__file__).resolve().parents[1]
p=root/'dist/assets/app.js';s=p.read_text()
start='/* CONTACT_SECTION_START */';end='/* CONTACT_SECTION_END */'
block=start+'\n'+(root/'content/contact-section.js').read_text()+'\n'+end+'\n'
if start in s:
 a=s.index(start);b=s.index(end,a)+len(end);s=s[:a]+block.rstrip()+s[b:]
else:
 a=s.index('function He({discipline:');s=s[:a]+block+s[a:]
 a=s.index('function He({discipline:');b=s.index('function Ue(',a);part=s[a:b]
 intro=part.index('children:[(0,S.jsxDEV)(_e,')
 footer=part.index('(0,S.jsxDEV)(`div`,{className:`footer-row`')
 part=part[:intro]+'children:[_.createElement(ContactPanel,{discipline:e}),'+part[footer:]
 part=part.replace('className:`contact ${e}`','className:`contact contact-refined ${e}`')
 s=s[:a]+part+s[b:]
p.write_text(s)
