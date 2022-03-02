export class Converter {
  constructor() {
    this._base58Table = "fZodR9XQDSUm21yCkr6zBqiveYah8bt4xsWpHnJE7jL5VG3guMTKNPAwcF";
    this._digitMap = [11, 10, 3, 8, 4, 6];
    this._xor = 177451812;
    this._add = 8728348608;
    this._aidRegExp = /(?:av)\d{1,9}/ig;
    this._bvidRegExp = /(?:[bB][vV])?1?[fZodR9XQDSUm21yCkr6zBqiveYah8bt4xsWpHnJE7jL5VG3guMTKNPAwcF]{9}/g;
    this._bvidTemplate = ["B", "V", "1", "", "", "4", "", "1", "", "7", "", ""];
  }
  _bvTobvid(bv) {
    if (bv.length === 12) {
      return bv;
    } else if (bv.length === 10) {
      return `BV${bv}`;
    } else if (bv.length === 9) {
      return `BV1${bv}`;
    } else {
      throw new Error("BV's length must be 9, 10 or 12");
    }
  }
  _bvidToAid(bvid) {
    let r = 0;
    for (let i = 0; i < 6; i++) {
      r += this._base58Table.indexOf(bvid[this._digitMap[i]]) * (58 ** i);
    }
    return 'av' + ((r - this._add) ^ this._xor);
  }
  bvidToAid(str) {
    return str.replace(this._bvidRegExp, (bv) => {
      return this._bvidToAid(this._bvTobvid(bv));
    });
  }
  _avToAid(av) {
    if (/^av/i.test(av)) {
      return av;
    } else {
      return `av${av}`;
    }
  }
  _aidToBvid(aid) {
    const av = (+aid.replace(/^av/g, "") ^ this._xor) + this._add;
    const bvidClone = Array.from(this._bvidTemplate);
    for (let i = 0; i < 6; i++) {
      bvidClone[this._digitMap[i]] = this._base58Table[Math.floor(av / 58 ** i) % 58];
    }
    return bvidClone.join("");
  }
  aidToBvid(str) {
    return str.replace(this._aidRegExp, (av) => {
      return this._aidToBvid(this._avToAid(av));
    });
  }
}