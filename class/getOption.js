export class getOption {
  constructor(executor) {
    this.executor = executor;
    this.successCallback = null;
    this.errorCallback = null;

    this.executor(this.resolve.bind(this), this.reject.bind(this));
  }

  then(successCallback) {
    this.successCallback = successCallback;
    return this;
  }

  catch(errorCallback) {
    this.errorCallback = errorCallback;
    return this;
  }

  resolve(value) {
    if (this.successCallback) {
      this.successCallback(value);
    }
  }

  reject(error) {
    if (this.errorCallback) {
      this.errorCallback(error);
    }
  }
}
