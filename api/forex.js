// api/forex.js

// 这里填入你截图里的真实凭证
const APPKEY = '78885';
const SIGN = '5ff0c3ce1d3a8939a7f685365f67e2c0';

export default async function handler(req, res) {
  // 1. 获取前端传来的参数
  const { curno = 'USD', bankno = 'ICBC' } = req.query;

  try {
    // 2. 构造 NowAPI 的请求地址
    // k780 的接口参数：appkey, sign, curno(币种), bankno(银行)
    const url = `http://api.k780.com/?appkey=${APPKEY}&sign=${SIGN}&curno=${curno}&bankno=${bankno}&format=json`;

    // 3. 向 NowAPI 发起请求
    const apiResponse = await fetch(url);
    const apiData = await apiResponse.json();

    // 4. 处理 NowAPI 返回的数据
    // k780 成功时 resultcode 为 '200'
    if (apiData.resultcode === '200') {
      const result = apiData.result;

      // 返回给前端的数据结构
      res.status(200).json({
        success: true,
        data: {
          bankName: result.bankName || '未知银行',
          curno: result.curno,
          curname: result.curname,
          time: result.time,
          curren2: result.curren2, // 现汇买入
          curren4: result.curren4  // 现汇卖出
        }
      });
    } else {
      // API 返回错误
      res.status(500).json({
        success: false,
        message: apiData.reason || 'API Error'
      });
    }

  } catch (error) {
    console.error('Error fetching forex:', error);
    res.status(500).json({
      success: false,
      message: '服务器内部错误'
    });
  }
}