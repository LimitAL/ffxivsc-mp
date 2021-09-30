export async function blobToString(blob) {
  return new Promise(resolve => {
    const reader = new FileReader();
    reader.onload = function () {
      const l = reader.result.split('');
      const m = l.map(v => v.charCodeAt());
      const x = m.map(v => v.toString(16).toUpperCase());
      const y = x.map(v => v.padStart(2, '0')); //不足2位补0
      const ret = y.join(' ');
      resolve(ret);
    }
    reader.readAsBinaryString(blob);
  })
}

export async function getRectByOffset(file, widthOffset, heightOffset, reverse) {
  let width = await this.blobToString(file.slice(...widthOffset));
  let height = await this.blobToString(file.slice(...heightOffset));

  if (reverse) {
    width = [width.slice(3, 5), width.slice(0, 2)].join(' ');
    height = [height.slice(3, 5), height.slice(0, 2)].join(' ');
  }
  const w = parseInt(width.replace(' ', ''), 16);
  const h = parseInt(height.replace(' ', ''), 16);
  return { w, h };
}