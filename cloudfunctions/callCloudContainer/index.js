// 云函数入口文件
const cloud = require('wx-server-sdk')

cloud.init()

// 云函数入口函数
exports.main = async (event, context) => {
  const { path, method, data, headers } = event;
  
  try {
    // 调用云托管服务，不指定env会使用云函数所在的默认环境
    const result = await cloud.callContainer({
      path: path || '/api/user/info',
      method: method || 'GET',
      header: {
        'X-WX-SERVICE': 'springboot-5uul',
        ...headers
      },
      data: data || {}
    });
    
    return {
      success: true,
      data: result.data
    };
  } catch (error) {
    console.error('调用云托管失败：', error);
    return {
      success: false,
      error: error.message
    };
  }
}
