export class User {
  avatar = "https://pic.ffxivsc.cn/item/6146a6092ab3f51d913425bd.png";
  beCollectionNum = 0;
  beGreatNum = 0;
  characterName = null;
  collectionNum = 0;
  createdTime = 0;
  fansNum = 0;
  forkNum = 0;
  forkState = 0;
  headImageUrl = "";
  homepage = null;

  name = "";
  nickname = "";
  pointNum = 0;
  scId = 0;
  signature = "";
  uid = "";
  username = "";
  worksNum = 0;
  worldId = 0;
  worldName = null;

  constructor({
    avatar,
    beCollectionNum,
    beGreatNum,
    characterName,
    collectionNum,
    createdTime,
    fansNum,
    forkNum,
    forkState,
    headImageUrl,
    homepage,
    name,
    nickname,
    pointNum,
    scId,
    signature,
    uid,
    username,
    worksNum,
    worldId,
    worldName
  }) {
    this.avatar = avatar;
    this.beCollectionNum = beCollectionNum;
    this.beGreatNum = beGreatNum;
    this.characterName = characterName;
    this.collectionNum = collectionNum;
    this.createdTime = createdTime;
    this.fansNum = fansNum;
    this.forkNum = forkNum;
    this.forkState = forkState;
    this.headImageUrl = headImageUrl;
    this.homepage = homepage;
    this.name = name;
    this.nickname = nickname;
    this.pointNum = pointNum;
    this.scId = scId;
    this.signature = signature;
    this.uid = uid;
    this.username = username;
    this.worksNum = worksNum;
    this.worldId = worldId;
    this.worldName = worldName;
  }
}