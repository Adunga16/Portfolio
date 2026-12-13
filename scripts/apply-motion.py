#!/usr/bin/env python3
"""Update the readable motion components in the published bundle."""
from pathlib import Path
root=Path(__file__).resolve().parents[1]
p=root/'dist/assets/app.js'
s=p.read_text()
start='/* PORTFOLIO_MOTION_START */'
end='/* PORTFOLIO_MOTION_END */'
block=start+'\n'+(root/'content/portfolio-motion.js').read_text()+'\n'+end
if start in s:
 a=s.index(start); b=s.index(end,a)+len(end); s=s[:a]+block+s[b:]
else:
 a=s.index('function ye({discipline:');s=s[:a]+block+'\n'+s[a:]
 a=s.index('function ye({discipline:');b=s.index('var be=',a);s=s[:a]+'function ye({discipline:e}){return _.createElement(MotionHero,{discipline:e})}'+s[b:]
 a=s.index('function He({discipline:');b=s.index('function Ue(',a)
 part=s[a:b].replace('children:[(0,S.jsxDEV)(_e,{children:`10 / NEXT MOVE`}', 'children:[_.createElement(MotionContactCard,{discipline:e}),(0,S.jsxDEV)(_e,{children:`10 / NEXT MOVE`}')
 s=s[:a]+part+s[b:]
 a=s.index('function Ue(');b=s.index('function We(',a);part=s[a:b].replace('children:[(0,S.jsxDEV)(ge,','children:[_.createElement(MotionPageEffects),(0,S.jsxDEV)(ge,',1);s=s[:a]+part+s[b:]
 a=s.index('function Se({discipline:');b=s.index('function Ce({project:',a);part=s[a:b].replace('(0,S.jsxDEV)(`p`,{children:t?`Visual work', '(0,S.jsxDEV)(MotionText,{children:t?`Visual work',1);s=s[:a]+part+s[b:]
p.write_text(s)
