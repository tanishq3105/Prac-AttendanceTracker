class ApiSuccess {
  constructor(success = true, data) {
    this.success = Boolean(success);
    this.data = data;
  }
}
export { ApiSuccess };
