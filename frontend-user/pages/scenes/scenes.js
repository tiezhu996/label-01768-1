/**
 * scenes.js - 经典场景页面逻辑
 * 展示标志性场景、道具和元素，支持分类筛选和展开详情
 */
/**
 * scenes.js - 经典场景页面逻辑
 * 展示标志性场景、道具和元素，支持分类筛选和展开详情
 */
const api = require('../../utils/api.js');

Page({
  data: {
    allList: [],           // 全部场景数据
    filteredList: [],      // 筛选后的列表
    currentFilter: '全部', // 当前筛选类别
    expandedIndex: -1      // 当前展开的卡片索引（-1表示无展开）
  },

  onLoad: function () {
    // 加载场景数据
    api.getScenes().then(data => {
        this.setData({
          allList: data,
          filteredList: data
        });
    }).catch(err => {
        console.error('Failed to load scenes', err);
    });
  },

  /**
   * onFilter - 分类筛选
   * 点击筛选标签时，过滤显示对应类别的场景
   */
  onFilter: function (e) {
    var type = e.currentTarget.dataset.type;
    var filtered = type === '全部'
      ? this.data.allList
      : this.data.allList.filter(function (item) { return item.category === type; });

    this.setData({
      currentFilter: type,
      filteredList: filtered,
      expandedIndex: -1  // 切换筛选时收起展开的卡片
    });
  },

  /**
   * onToggleDetail - 展开/收起场景详情
   */
  onToggleDetail: function (e) {
    var index = e.currentTarget.dataset.index;
    this.setData({
      // 如果点击的是已展开的卡片，就收起；否则展开点击的卡片
      expandedIndex: this.data.expandedIndex === index ? -1 : index
    });
  }
});
