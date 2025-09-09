import axios from "axios";

const API = {
  getTaskList: (params) =>
    axios.get("http://localhost:4000/api/user/task/list", { params }),
};

export default API;
