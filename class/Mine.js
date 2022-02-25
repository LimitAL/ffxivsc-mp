import { User } from "./User";

export class Mine extends User {
  email = null;
  mobile = null;
  isAdmin = 0;
  isBindForQQApp = 0;
  isBindForQQMiniProgram = 0;
  isBindForWeixinApp = 0;
  isBindForWeixinMiniProgram = 0;
  isBindShengQu = 0;
  isBindWeibo = 0;
  isDownload = 1;

  constructor(data) {
    super(data);
    this.email = data.email;
    this.mobile = data.mobile;
    this.isAdmin = data.isAdmin;
    this.isBindForQQApp = data.isBindForQQApp;
    this.isBindForQQMiniProgram = data.isBindForQQMiniProgram;
    this.isBindForWeixinApp = data.isBindForWeixinApp;
    this.isBindForWeixinMiniProgram = data.isBindForWeixinMiniProgram;
    this.isBindShengQu = data.isBindShengQu;
    this.isBindWeibo = data.isBindWeibo;
    this.isDownload = data.isDownload;
  }
}