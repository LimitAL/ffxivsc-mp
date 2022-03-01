/*
作者：mcfx
链接：https://www.zhihu.com/question/381784377/answer/1099438784
来源：知乎著作权归作者所有。商业转载请联系作者获得授权，非商业转载请注明出处。
*/
/*Python to JavaScript：Mannix_Wu
QQ:3068758340
E-mail:Steveandjobs3068758340@gmail.com
如果要使用这段代码请保留这两个注释*/
var table = "fZodR9XQDSUm21yCkr6zBqiveYah8bt4xsWpHnJE7jL5VG3guMTKNPAwcF";
var tr = {};
for (let i = 0; i < 58; i++) {
  tr[table[i]] = i;
}
var s = [11, 10, 3, 8, 4, 6];
var xor = 177451812,
  add = 8728348608;

export function dec(x) {
  var r = 0;
  for (let i = 0; i < 6; i++) {
    r += tr[x[s[i]]] * Math.pow(58, i);
  }
  return (r - add) ^ xor;
}

function enc(x) {
  x = (x ^ xor) + add;
  var r = "BV1  4 1 7  ".split("");
  for (let i = 0; i < 6; i++) {
    r[s[i]] = table[Math.floor(x / Math.pow(58, i)) % 58];
  }
  return r.join("");
}