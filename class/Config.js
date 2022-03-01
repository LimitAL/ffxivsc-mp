import { api } from "../utils/http";

export class Config {
  glamourFormConfig = null;
  chakaFormConfig = null;

  constructor() {
    this.glamourFormConfig = new GlamourFormConfig();
    this.chakaFormConfig = new ChakaFormConfig();
  }
}

// 幻化表单配置信息
export class GlamourFormConfig {
  jobDefault = [];
  jobForm = [];
  jobType = [];
  race = [];
  sex = [];
  sort = [];
  time = [];

  constructor() {
    this.loadData();
  }

  loadData() {
    api({
      url: 'config/getGlamourFormConfig',
    }).then(res => {
      this.jobDefault = res.data.jobDefault;
      this.jobForm = res.data.jobForm;
      this.jobType = res.data.jobType;
      this.race = res.data.race;
      this.sex = res.data.sex;
      this.sort = res.data.sort;
      this.time = res.data.time;
    });
  }

  // 获取投稿结构体（职业）
  getSubmitOptions() {
    return this.jobForm.map(item => {
      return {
        id: item.id,
        text: item.title,
        children: item.job.map(item => {
          return {
            id: item.jobId,
            text: item.jobName,
            classJob: item.jobCategory
          }
        })
      };
    });
  }

  // 获取搜索结构体（职业）
  getSearchOptions() {
    return this.jobType.map(item => {
      return {
        text: item.jobTypeName,
        children: item.job.map(item => {
          return {
            id: item.jobId,
            text: item.jobName,
            type: item.jobType
          }
        })
      };
    });
  };

  // 获取搜索结构体（种族）
  getSearchOptionsForRace() {
    return this.race.map(item => {
      return {
        text: item.raceName,
        value: item.raceId
      };
    });
  };

  // 获取搜索结构体（性别）
  getSearchOptionsForSex() {
    return this.sex.map(item => {
      return {
        text: item.sexName,
        value: item.sexId
      };
    });
  };

  // 获取搜索结构体（排序）
  getSearchOptionsForSort() {
    return this.sort.map(item => {
      return {
        text: item.key,
        value: item.value
      };
    });
  };

  // 获取搜索结构体（时间）
  getSearchOptionsForTime() {
    return this.time.map(item => {
      return {
        text: item.key,
        value: item.value
      };
    });
  };
}

// 摄影表单配置信息
export class ChakaFormConfig {
  sort = [];
  style = [];
  time = [];

  constructor() {
    this.loadData();
  }

  loadData() {
    api({
      url: 'config/getChakaFormConfig',
    }).then(res => {
      this.sort = res.data.sort;
      this.style = res.data.style;
      this.time = res.data.time;
    });
  }

  // 获取搜索结构体（分类）
  getSearchOptions() {
    return this.style.map(item => {
      return {
        text: item.styleName,
        value: item.styleId
      };
    });
  }

  // 获取搜索结构体（分类）VantSheetAction组件结构
  getSearchOptionsForSheetAction() {
    return this.style.map(item => {
      return {
        name: item.styleName,
        value: item.styleId
      };
    });
  }

  // 获取搜索结构体（排序）
  getSearchOptionsForSort() {
    return this.sort.map(item => {
      return {
        text: item.key,
        value: item.value
      };
    });
  }

  // 获取搜索结构体（时间）
  getSearchOptionsForTime() {
    return this.time.map(item => {
      return {
        text: item.key,
        value: item.value
      };
    });
  }
}