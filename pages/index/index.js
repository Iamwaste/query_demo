const app = getApp()
var util = require('../../utils/util.js');
// pages/index/index.js
Page({

  /**
   * 页面的初始数据
   */
  data: {
  statu:1,
  theday:"",
  day:"10",
  city: '',
  date: '',
  temp: '',
  condition: '',
  wind: ''
  },

  /**
   * 生命周期函数--监听页面加载
   */
  getToday: function () {
    let day =  util.formatTime(new Date()) ;
    let theday=day;  
    console.log(theday);
    this.setData({
     theDay:theday
    })
  },
  onLoad: function (options) {
  this.getToday();
  },

  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady: function () {

  },

  /**
   * 生命周期函数--监听页面显示
   */
  onShow: function () {

  },

  /**
   * 生命周期函数--监听页面隐藏
   */
  onHide: function () {

  },

  /**
   * 生命周期函数--监听页面卸载
   */
  onUnload: function () {

  },

  /**
   * 页面相关事件处理函数--监听用户下拉动作
   */
  onPullDownRefresh: function () {

  },

  /**
   * 页面上拉触底事件的处理函数
   */
  onReachBottom: function () {

  },

  /**
   * 用户点击右上角分享
   */
  onShareAppMessage: function () {

  },

  getWeather() {
    
      // 1. 格式化当日日期（统一格式：YYYY-MM-DD）
      const today = new Date();
      const formattedDate = `${today.getFullYear()}-${(today.getMonth() + 1).toString().padStart(2, '0')}-${today.getDate().toString().padStart(2, '0')}`;
  
      // 2. 按城市硬编码天气（扩展更多城市示例）
      const cityWeatherMap = {
        北京: { temp: '25℃', condition: '晴', wind: '微风' },
        上海: { temp: '28℃', condition: '多云', wind: '东风3级' },
        广州: { temp: '30℃', condition: '雷阵雨', wind: '南风2级' },
        深圳: { temp: '31℃', condition: '多云转晴', wind: '北风2级' },
        成都: { temp: '22℃', condition: '阴', wind: '无风' },
        杭州: { temp: '26℃', condition: '晴转多云', wind: '东南风3级' }
      };
  
      // 3. 处理城市不存在的场景（友好降级）
      const targetCity = this.data.city || '北京';
      const weatherDetail = cityWeatherMap[targetCity] || {
        temp: '暂无数据',
        condition: '暂无数据',
        wind: '暂无数据'
      };
  
      console.log(weatherDetail)
      // 4. 更新页面数据（补充风力展示）
      this.setData({
        statu:2,
        city: targetCity,
        date: formattedDate,
        temp: weatherDetail.temp,
        condition: weatherDetail.condition,
        wind: weatherDetail.wind
      });
  
      // 5. 空城市提示（可选）
      if (!this.data.city) {
        wx.showToast({
          title: '未输入城市，默认查询北京',
          icon: 'none',
          duration: 1500
        });
      }
  },

  Input_city: function(res){
    var value = res.detail.value;
    console.log(value);
    this.setData({city:value});
  },

  
})