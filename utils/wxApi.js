import vanToast from '../miniprogram_npm/@vant/weapp/toast/toast';


// Toast
export const Toast = {
  info: function (message, context) {
    vanToast({
      message,
      context
    });
  },
  loading: function (message, context) {
    vanToast.loading({
      message,
      context,
      duration: 0
    });
  }
}