export class Notice {
  isDialog = 0;
  messageId = 0;
  title = '';
  content = [];

  callback = null;

  constructor() {

  }

  setData({ isDialog, messageId, title, content }) {
    this.isDialog = isDialog;
    this.messageId = messageId;
    this.title = title;
    this.content = content.split(/\n/);
    this.callback && this.callback();
  }
}