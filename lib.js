(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.ClutchLab=factory();}(typeof self!=='undefined'?self:this,function(){
'use strict';
function num(raw,label){const s=String(raw).trim().replace(/[\u0660-\u0669]/g,c=>String(c.charCodeAt(0)-1632)).replace(/[\u06f0-\u06f9]/g,c=>String(c.charCodeAt(0)-1776)).replace(/[\u066b\u060c]/g,'.').replace(/[\u2212\u2013]/g,'-');if(!/^[+-]?\d+(\.\d+)?$/.test(s))throw Error('اكتب '+label+' رقمًا.');return +s;}
function fmt(x){if(x===0)return '0';const a=Math.abs(x);if(a>=1e7||a<1e-4)return x.toExponential(4).replace(/^-/,'−');let s=x.toPrecision(6);if(s.indexOf('e')>=0)s=x.toFixed(10);s=s.replace(/(\.\d*?)0+$/,'$1').replace(/\.$/,'');return s.replace(/^-/,'−');}
function positive(raw,label){const v=num(raw,label);if(v<=0)throw Error(label+' يجب أن يكون أكبر من صفر.');return v;}
function friction(raw){const v=num(raw,'معامل الاحتكاك');if(v<=0)throw Error('معامل الاحتكاك يجب أن يكون أكبر من صفر.');if(v>1)throw Error('معامل الاحتكاك لا يزيد على 1.');return v;}
function surfaces(raw){const v=num(raw,'عدد أسطح الاحتكاك');if(!Number.isInteger(v))throw Error('عدد أسطح الاحتكاك يجب أن يكون عددًا صحيحًا.');if(v<1)throw Error('عدد أسطح الاحتكاك يجب أن يكون 1 على الأقل.');return v;}
function radii(roRaw,riRaw){
  const ro=positive(roRaw,'نصف القطر الخارجي (mm)'),ri=positive(riRaw,'نصف القطر الداخلي (mm)');
  if(ri>=ro)throw Error('نصف القطر الداخلي يجب أن يكون أصغر من الخارجي.');
  return {ro,ri,mean:(ro+ri)/2};
}
function torque(muRaw,forceRaw,nRaw,roRaw,riRaw){
  const mu=friction(muRaw),W=positive(forceRaw,'القوة الضاغطة (N)'),n=surfaces(nRaw),R=radii(roRaw,riRaw);
  const mean=R.mean/1000;
  return {mu,force:W,surfaces:n,meanRadius:R.mean,torque:mu*W*n*mean,area:Math.PI*(R.ro*R.ro-R.ri*R.ri)};
}
function power(torqueRaw,rpmRaw){
  const T=positive(torqueRaw,'عزم القابض (N·m)'),N=positive(rpmRaw,'سرعة الدوران (rpm)');
  const omega=2*Math.PI*N/60;
  return {torque:T,rpm:N,omega,power:T*omega,kilowatt:T*omega/1000};
}
function cone(muRaw,forceRaw,nRaw,roRaw,riRaw,angleRaw){
  const base=torque(muRaw,forceRaw,nRaw,roRaw,riRaw);
  const a=positive(angleRaw,'زاوية القابض المخروطي (درجة)');
  if(a>=90)throw Error('زاوية القابض المخروطي يجب أن تكون أقل من 90 درجة.');
  const s=Math.sin(a*Math.PI/180);
  return {angle:a,torque:base.torque/s,multiplier:1/s,flat:base.torque};
}
return {torque,power,cone,fmt};
}));