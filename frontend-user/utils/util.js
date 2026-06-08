/**
 * util.js - 通用工具函数
 * 提供各页面共用的辅助方法
 */

/**
 * formatTime - 将Date对象格式化为 "YYYY-MM-DD HH:mm:ss" 字符串
 * @param {Date} date - 要格式化的日期对象
 * @returns {string} 格式化后的日期字符串
 */
var formatTime = function (date) {
  var year = date.getFullYear();        // 获取年份
  var month = date.getMonth() + 1;      // 获取月份（0-11，所以+1）
  var day = date.getDate();             // 获取日
  var hour = date.getHours();           // 获取小时
  var minute = date.getMinutes();       // 获取分钟
  var second = date.getSeconds();       // 获取秒

  // 使用 formatNumber 确保数字为两位（如 01, 02）
  return [year, month, day].map(formatNumber).join('-') + ' '
    + [hour, minute, second].map(formatNumber).join(':');
};

/**
 * formatNumber - 将数字补零为两位字符串
 * 例如: 5 → "05", 12 → "12"
 * @param {number} n - 要格式化的数字
 * @returns {string} 补零后的字符串
 */
var formatNumber = function (n) {
  n = n.toString();                     // 先转为字符串
  return n.length === 1 ? '0' + n : n;  // 如果只有1位则前面加0
};

/**
 * shuffleArray - 随机打乱数组顺序（Fisher-Yates洗牌算法）
 * 用于随机出题等场景
 * @param {Array} arr - 要打乱的数组
 * @returns {Array} 打乱后的新数组（不改变原数组）
 */
var shuffleArray = function (arr) {
  var newArr = arr.slice();             // 创建数组副本，不修改原数组
  // 从数组末尾开始，依次与前面的随机位置交换
  for (var i = newArr.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));  // 生成0到i之间的随机数
    var temp = newArr[i];               // 交换位置
    newArr[i] = newArr[j];
    newArr[j] = temp;
  }
  return newArr;
};

/**
 * formatDate - 将日期字符串格式化为友好的显示格式
 * 例如: "2025-11-15" → "2025年11月15日"
 * @param {string} dateStr - 日期字符串 "YYYY-MM-DD"
 * @returns {string} 格式化后的中文日期
 */
var formatDate = function (dateStr) {
  var parts = dateStr.split('-');       // 按 "-" 分割日期字符串
  return parts[0] + '年' + parseInt(parts[1]) + '月' + parseInt(parts[2]) + '日';
};

/**
 * truncateText - 截断文本到指定长度，超出部分用"..."替代
 * @param {string} text - 原始文本
 * @param {number} maxLength - 最大字符数
 * @returns {string} 截断后的文本
 */
var truncateText = function (text, maxLength) {
  if (text.length <= maxLength) return text;    // 没超长就直接返回
  return text.substring(0, maxLength) + '...';  // 截断并加省略号
};

/**
 * generateId - 生成一个简单的唯一标识符
 * 用于给新创建的留言等数据分配ID
 * @returns {string} 唯一标识字符串
 */
var generateId = function () {
  // 使用当前时间戳 + 随机数来生成唯一ID
  return Date.now().toString(36) + Math.random().toString(36).substr(2, 5);
};

// 导出所有工具函数，供其他文件使用
// 其他文件用 var util = require('../../utils/util.js') 来引入
module.exports = {
  formatTime: formatTime,
  formatNumber: formatNumber,
  shuffleArray: shuffleArray,
  formatDate: formatDate,
  truncateText: truncateText,
  generateId: generateId
};
