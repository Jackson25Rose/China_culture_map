export interface ProvinceMeta {
  name: string
  abbr: string
  capital: string
  area: string
  population: string
  geoCode: string
  cities: CityBasic[]
}

export interface CityBasic {
  id: string       // URL slug
  name: string     // display name
  geoCode: string  // DataV API code
  type?: string    // 地级市/自治州/直辖市辖区等
  area?: string
  population?: string
  gdp?: string
  districts?: string
}

export interface CityOverview {
  id: string
  name: string
  provinceId: string
  provinceName: string
  type: string
  area: string
  population: string
  gdp: string
  districts: string
  geoCode: string
}

// ============================================================
// 34 省级行政区完整数据
// ============================================================
export const provinceMeta: Record<string, ProvinceMeta> = {
  beijing: {
    name: '北京市', abbr: '京', capital: '北京市',
    area: '1.64万km²', population: '2188万', geoCode: '110000',
    cities: [
      { id: '东城', name: '东城区', geoCode: '110101' },
      { id: '西城', name: '西城区', geoCode: '110102' },
      { id: '朝阳', name: '朝阳区', geoCode: '110105' },
      { id: '丰台', name: '丰台区', geoCode: '110106' },
      { id: '石景山', name: '石景山区', geoCode: '110107' },
      { id: '海淀', name: '海淀区', geoCode: '110108' },
      { id: '门头沟', name: '门头沟区', geoCode: '110109' },
      { id: '房山', name: '房山区', geoCode: '110111' },
      { id: '通州', name: '通州区', geoCode: '110112' },
      { id: '顺义', name: '顺义区', geoCode: '110113' },
      { id: '昌平', name: '昌平区', geoCode: '110114' },
      { id: '大兴', name: '大兴区', geoCode: '110115' },
      { id: '怀柔', name: '怀柔区', geoCode: '110116' },
      { id: '平谷', name: '平谷区', geoCode: '110117' },
      { id: '密云', name: '密云区', geoCode: '110118' },
      { id: '延庆', name: '延庆区', geoCode: '110119' },
    ],
  },
  tianjin: {
    name: '天津市', abbr: '津', capital: '天津市',
    area: '1.19万km²', population: '1373万', geoCode: '120000',
    cities: [
      { id: '和平', name: '和平区', geoCode: '120101' },
      { id: '河东', name: '河东区', geoCode: '120102' },
      { id: '河西', name: '河西区', geoCode: '120103' },
      { id: '南开', name: '南开区', geoCode: '120104' },
      { id: '河北', name: '河北区', geoCode: '120105' },
      { id: '红桥', name: '红桥区', geoCode: '120106' },
      { id: '东丽', name: '东丽区', geoCode: '120110' },
      { id: '西青', name: '西青区', geoCode: '120111' },
      { id: '津南', name: '津南区', geoCode: '120112' },
      { id: '北辰', name: '北辰区', geoCode: '120113' },
      { id: '武清', name: '武清区', geoCode: '120114' },
      { id: '宝坻', name: '宝坻区', geoCode: '120115' },
      { id: '滨海新区', name: '滨海新区', geoCode: '120116' },
      { id: '宁河', name: '宁河区', geoCode: '120117' },
      { id: '静海', name: '静海区', geoCode: '120118' },
      { id: '蓟州', name: '蓟州区', geoCode: '120119' },
    ],
  },
  hebei: {
    name: '河北省', abbr: '冀', capital: '石家庄市',
    area: '18.88万km²', population: '7420万', geoCode: '130000',
    cities: [
      { id: '石家庄', name: '石家庄市', geoCode: '130100' },
      { id: '唐山', name: '唐山市', geoCode: '130200' },
      { id: '秦皇岛', name: '秦皇岛市', geoCode: '130300' },
      { id: '邯郸', name: '邯郸市', geoCode: '130400' },
      { id: '邢台', name: '邢台市', geoCode: '130500' },
      { id: '保定', name: '保定市', geoCode: '130600' },
      { id: '张家口', name: '张家口市', geoCode: '130700' },
      { id: '承德', name: '承德市', geoCode: '130800' },
      { id: '沧州', name: '沧州市', geoCode: '130900' },
      { id: '廊坊', name: '廊坊市', geoCode: '131000' },
      { id: '衡水', name: '衡水市', geoCode: '131100' },
    ],
  },
  shanxi: {
    name: '山西省', abbr: '晋', capital: '太原市',
    area: '15.67万km²', population: '3480万', geoCode: '140000',
    cities: [
      { id: '太原', name: '太原市', geoCode: '140100' },
      { id: '大同', name: '大同市', geoCode: '140200' },
      { id: '阳泉', name: '阳泉市', geoCode: '140300' },
      { id: '长治', name: '长治市', geoCode: '140400' },
      { id: '晋城', name: '晋城市', geoCode: '140500' },
      { id: '朔州', name: '朔州市', geoCode: '140600' },
      { id: '晋中', name: '晋中市', geoCode: '140700' },
      { id: '运城', name: '运城市', geoCode: '140800' },
      { id: '忻州', name: '忻州市', geoCode: '140900' },
      { id: '临汾', name: '临汾市', geoCode: '141000' },
      { id: '吕梁', name: '吕梁市', geoCode: '141100' },
    ],
  },
  neimenggu: {
    name: '内蒙古自治区', abbr: '蒙', capital: '呼和浩特市',
    area: '118.3万km²', population: '2400万', geoCode: '150000',
    cities: [
      { id: '呼和浩特', name: '呼和浩特市', geoCode: '150100' },
      { id: '包头', name: '包头市', geoCode: '150200' },
      { id: '乌海', name: '乌海市', geoCode: '150300' },
      { id: '赤峰', name: '赤峰市', geoCode: '150400' },
      { id: '通辽', name: '通辽市', geoCode: '150500' },
      { id: '鄂尔多斯', name: '鄂尔多斯市', geoCode: '150600' },
      { id: '呼伦贝尔', name: '呼伦贝尔市', geoCode: '150700' },
      { id: '巴彦淖尔', name: '巴彦淖尔市', geoCode: '150800' },
      { id: '乌兰察布', name: '乌兰察布市', geoCode: '150900' },
      { id: '兴安', name: '兴安盟', geoCode: '152200', type: '盟' },
      { id: '锡林郭勒', name: '锡林郭勒盟', geoCode: '152500', type: '盟' },
      { id: '阿拉善', name: '阿拉善盟', geoCode: '152900', type: '盟' },
    ],
  },
  liaoning: {
    name: '辽宁省', abbr: '辽', capital: '沈阳市',
    area: '14.8万km²', population: '4259万', geoCode: '210000',
    cities: [
      { id: '沈阳', name: '沈阳市', geoCode: '210100' },
      { id: '大连', name: '大连市', geoCode: '210200' },
      { id: '鞍山', name: '鞍山市', geoCode: '210300' },
      { id: '抚顺', name: '抚顺市', geoCode: '210400' },
      { id: '本溪', name: '本溪市', geoCode: '210500' },
      { id: '丹东', name: '丹东市', geoCode: '210600' },
      { id: '锦州', name: '锦州市', geoCode: '210700' },
      { id: '营口', name: '营口市', geoCode: '210800' },
      { id: '阜新', name: '阜新市', geoCode: '210900' },
      { id: '辽阳', name: '辽阳市', geoCode: '211000' },
      { id: '盘锦', name: '盘锦市', geoCode: '211100' },
      { id: '铁岭', name: '铁岭市', geoCode: '211200' },
      { id: '朝阳', name: '朝阳市', geoCode: '211300' },
      { id: '葫芦岛', name: '葫芦岛市', geoCode: '211400' },
    ],
  },
  jilin: {
    name: '吉林省', abbr: '吉', capital: '长春市',
    area: '18.74万km²', population: '2407万', geoCode: '220000',
    cities: [
      { id: '长春', name: '长春市', geoCode: '220100' },
      { id: '吉林', name: '吉林市', geoCode: '220200' },
      { id: '四平', name: '四平市', geoCode: '220300' },
      { id: '辽源', name: '辽源市', geoCode: '220400' },
      { id: '通化', name: '通化市', geoCode: '220500' },
      { id: '白山', name: '白山市', geoCode: '220600' },
      { id: '松原', name: '松原市', geoCode: '220700' },
      { id: '白城', name: '白城市', geoCode: '220800' },
      { id: '延边', name: '延边朝鲜族自治州', geoCode: '222400', type: '自治州' },
    ],
  },
  heilongjiang: {
    name: '黑龙江省', abbr: '黑', capital: '哈尔滨市',
    area: '47.3万km²', population: '3125万', geoCode: '230000',
    cities: [
      { id: '哈尔滨', name: '哈尔滨市', geoCode: '230100' },
      { id: '齐齐哈尔', name: '齐齐哈尔市', geoCode: '230200' },
      { id: '鸡西', name: '鸡西市', geoCode: '230300' },
      { id: '鹤岗', name: '鹤岗市', geoCode: '230400' },
      { id: '双鸭山', name: '双鸭山市', geoCode: '230500' },
      { id: '大庆', name: '大庆市', geoCode: '230600' },
      { id: '伊春', name: '伊春市', geoCode: '230700' },
      { id: '佳木斯', name: '佳木斯市', geoCode: '230800' },
      { id: '七台河', name: '七台河市', geoCode: '230900' },
      { id: '牡丹江', name: '牡丹江市', geoCode: '231000' },
      { id: '黑河', name: '黑河市', geoCode: '231100' },
      { id: '绥化', name: '绥化市', geoCode: '231200' },
      { id: '大兴安岭', name: '大兴安岭地区', geoCode: '232700', type: '地区' },
    ],
  },
  shanghai: {
    name: '上海市', abbr: '沪', capital: '上海市',
    area: '0.63万km²', population: '2487万', geoCode: '310000',
    cities: [
      { id: '黄浦', name: '黄浦区', geoCode: '310101' },
      { id: '徐汇', name: '徐汇区', geoCode: '310104' },
      { id: '长宁', name: '长宁区', geoCode: '310105' },
      { id: '静安', name: '静安区', geoCode: '310106' },
      { id: '普陀', name: '普陀区', geoCode: '310107' },
      { id: '虹口', name: '虹口区', geoCode: '310109' },
      { id: '杨浦', name: '杨浦区', geoCode: '310110' },
      { id: '闵行', name: '闵行区', geoCode: '310112' },
      { id: '宝山', name: '宝山区', geoCode: '310113' },
      { id: '嘉定', name: '嘉定区', geoCode: '310114' },
      { id: '浦东新区', name: '浦东新区', geoCode: '310115' },
      { id: '金山', name: '金山区', geoCode: '310116' },
      { id: '松江', name: '松江区', geoCode: '310117' },
      { id: '青浦', name: '青浦区', geoCode: '310118' },
      { id: '奉贤', name: '奉贤区', geoCode: '310120' },
      { id: '崇明', name: '崇明区', geoCode: '310151' },
    ],
  },
  jiangsu: {
    name: '江苏省', abbr: '苏', capital: '南京市',
    area: '10.72万km²', population: '8515万', geoCode: '320000',
    cities: [
      { id: '南京', name: '南京市', geoCode: '320100' },
      { id: '无锡', name: '无锡市', geoCode: '320200' },
      { id: '徐州', name: '徐州市', geoCode: '320300' },
      { id: '常州', name: '常州市', geoCode: '320400' },
      { id: '苏州', name: '苏州市', geoCode: '320500' },
      { id: '南通', name: '南通市', geoCode: '320600' },
      { id: '连云港', name: '连云港市', geoCode: '320700' },
      { id: '淮安', name: '淮安市', geoCode: '320800' },
      { id: '盐城', name: '盐城市', geoCode: '320900' },
      { id: '扬州', name: '扬州市', geoCode: '321000' },
      { id: '镇江', name: '镇江市', geoCode: '321100' },
      { id: '泰州', name: '泰州市', geoCode: '321200' },
      { id: '宿迁', name: '宿迁市', geoCode: '321300' },
    ],
  },
  zhejiang: {
    name: '浙江省', abbr: '浙', capital: '杭州市',
    area: '10.55万km²', population: '6577万', geoCode: '330000',
    cities: [
      { id: '杭州', name: '杭州市', geoCode: '330100' },
      { id: '宁波', name: '宁波市', geoCode: '330200' },
      { id: '温州', name: '温州市', geoCode: '330300' },
      { id: '嘉兴', name: '嘉兴市', geoCode: '330400' },
      { id: '湖州', name: '湖州市', geoCode: '330500' },
      { id: '绍兴', name: '绍兴市', geoCode: '330600' },
      { id: '金华', name: '金华市', geoCode: '330700' },
      { id: '衢州', name: '衢州市', geoCode: '330800' },
      { id: '舟山', name: '舟山市', geoCode: '330900' },
      { id: '台州', name: '台州市', geoCode: '331000' },
      { id: '丽水', name: '丽水市', geoCode: '331100' },
    ],
  },
  anhui: {
    name: '安徽省', abbr: '皖', capital: '合肥市',
    area: '14.01万km²', population: '6127万', geoCode: '340000',
    cities: [
      { id: '合肥', name: '合肥市', geoCode: '340100' },
      { id: '芜湖', name: '芜湖市', geoCode: '340200' },
      { id: '蚌埠', name: '蚌埠市', geoCode: '340300' },
      { id: '淮南', name: '淮南市', geoCode: '340400' },
      { id: '马鞍山', name: '马鞍山市', geoCode: '340500' },
      { id: '淮北', name: '淮北市', geoCode: '340600' },
      { id: '铜陵', name: '铜陵市', geoCode: '340700' },
      { id: '安庆', name: '安庆市', geoCode: '340800' },
      { id: '黄山', name: '黄山市', geoCode: '341000' },
      { id: '滁州', name: '滁州市', geoCode: '341100' },
      { id: '阜阳', name: '阜阳市', geoCode: '341200' },
      { id: '宿州', name: '宿州市', geoCode: '341300' },
      { id: '六安', name: '六安市', geoCode: '341500' },
      { id: '亳州', name: '亳州市', geoCode: '341600' },
      { id: '池州', name: '池州市', geoCode: '341700' },
      { id: '宣城', name: '宣城市', geoCode: '341800' },
    ],
  },
  fujian: {
    name: '福建省', abbr: '闽', capital: '福州市',
    area: '12.4万km²', population: '4188万', geoCode: '350000',
    cities: [
      { id: '福州', name: '福州市', geoCode: '350100' },
      { id: '厦门', name: '厦门市', geoCode: '350200' },
      { id: '莆田', name: '莆田市', geoCode: '350300' },
      { id: '三明', name: '三明市', geoCode: '350400' },
      { id: '泉州', name: '泉州市', geoCode: '350500' },
      { id: '漳州', name: '漳州市', geoCode: '350600' },
      { id: '南平', name: '南平市', geoCode: '350700' },
      { id: '龙岩', name: '龙岩市', geoCode: '350800' },
      { id: '宁德', name: '宁德市', geoCode: '350900' },
    ],
  },
  jiangxi: {
    name: '江西省', abbr: '赣', capital: '南昌市',
    area: '16.69万km²', population: '4518万', geoCode: '360000',
    cities: [
      { id: '南昌', name: '南昌市', geoCode: '360100' },
      { id: '景德镇', name: '景德镇市', geoCode: '360200' },
      { id: '萍乡', name: '萍乡市', geoCode: '360300' },
      { id: '九江', name: '九江市', geoCode: '360400' },
      { id: '新余', name: '新余市', geoCode: '360500' },
      { id: '鹰潭', name: '鹰潭市', geoCode: '360600' },
      { id: '赣州', name: '赣州市', geoCode: '360700' },
      { id: '吉安', name: '吉安市', geoCode: '360800' },
      { id: '宜春', name: '宜春市', geoCode: '360900' },
      { id: '抚州', name: '抚州市', geoCode: '361000' },
      { id: '上饶', name: '上饶市', geoCode: '361100' },
    ],
  },
  shandong: {
    name: '山东省', abbr: '鲁', capital: '济南市',
    area: '15.79万km²', population: '10170万', geoCode: '370000',
    cities: [
      { id: '济南', name: '济南市', geoCode: '370100' },
      { id: '青岛', name: '青岛市', geoCode: '370200' },
      { id: '淄博', name: '淄博市', geoCode: '370300' },
      { id: '枣庄', name: '枣庄市', geoCode: '370400' },
      { id: '东营', name: '东营市', geoCode: '370500' },
      { id: '烟台', name: '烟台市', geoCode: '370600' },
      { id: '潍坊', name: '潍坊市', geoCode: '370700' },
      { id: '济宁', name: '济宁市', geoCode: '370800' },
      { id: '泰安', name: '泰安市', geoCode: '370900' },
      { id: '威海', name: '威海市', geoCode: '371000' },
      { id: '日照', name: '日照市', geoCode: '371100' },
      { id: '临沂', name: '临沂市', geoCode: '371300' },
      { id: '德州', name: '德州市', geoCode: '371400' },
      { id: '聊城', name: '聊城市', geoCode: '371500' },
      { id: '滨州', name: '滨州市', geoCode: '371600' },
      { id: '菏泽', name: '菏泽市', geoCode: '371700' },
    ],
  },
  henan: {
    name: '河南省', abbr: '豫', capital: '郑州市',
    area: '16.7万km²', population: '9872万', geoCode: '410000',
    cities: [
      { id: '郑州', name: '郑州市', geoCode: '410100' },
      { id: '开封', name: '开封市', geoCode: '410200' },
      { id: '洛阳', name: '洛阳市', geoCode: '410300' },
      { id: '平顶山', name: '平顶山市', geoCode: '410400' },
      { id: '安阳', name: '安阳市', geoCode: '410500' },
      { id: '鹤壁', name: '鹤壁市', geoCode: '410600' },
      { id: '新乡', name: '新乡市', geoCode: '410700' },
      { id: '焦作', name: '焦作市', geoCode: '410800' },
      { id: '濮阳', name: '濮阳市', geoCode: '410900' },
      { id: '许昌', name: '许昌市', geoCode: '411000' },
      { id: '漯河', name: '漯河市', geoCode: '411100' },
      { id: '三门峡', name: '三门峡市', geoCode: '411200' },
      { id: '南阳', name: '南阳市', geoCode: '411300' },
      { id: '商丘', name: '商丘市', geoCode: '411400' },
      { id: '信阳', name: '信阳市', geoCode: '411500' },
      { id: '周口', name: '周口市', geoCode: '411600' },
      { id: '驻马店', name: '驻马店市', geoCode: '411700' },
      { id: '济源', name: '济源市', geoCode: '419001' },
    ],
  },
  hubei: {
    name: '湖北省', abbr: '鄂', capital: '武汉市',
    area: '18.59万km²', population: '5830万', geoCode: '420000',
    cities: [
      { id: '武汉', name: '武汉市', geoCode: '420100' },
      { id: '黄石', name: '黄石市', geoCode: '420200' },
      { id: '十堰', name: '十堰市', geoCode: '420300' },
      { id: '宜昌', name: '宜昌市', geoCode: '420500' },
      { id: '襄阳', name: '襄阳市', geoCode: '420600' },
      { id: '鄂州', name: '鄂州市', geoCode: '420700' },
      { id: '荆门', name: '荆门市', geoCode: '420800' },
      { id: '孝感', name: '孝感市', geoCode: '420900' },
      { id: '荆州', name: '荆州市', geoCode: '421000' },
      { id: '黄冈', name: '黄冈市', geoCode: '421100' },
      { id: '咸宁', name: '咸宁市', geoCode: '421200' },
      { id: '随州', name: '随州市', geoCode: '421300' },
      { id: '恩施', name: '恩施土家族苗族自治州', geoCode: '422800', type: '自治州' },
      { id: '仙桃', name: '仙桃市', geoCode: '429004' },
      { id: '潜江', name: '潜江市', geoCode: '429005' },
      { id: '天门', name: '天门市', geoCode: '429006' },
      { id: '神农架', name: '神农架林区', geoCode: '429021', type: '林区' },
    ],
  },
  hunan: {
    name: '湖南省', abbr: '湘', capital: '长沙市',
    area: '21.18万km²', population: '6604万', geoCode: '430000',
    cities: [
      { id: '长沙', name: '长沙市', geoCode: '430100' },
      { id: '株洲', name: '株洲市', geoCode: '430200' },
      { id: '湘潭', name: '湘潭市', geoCode: '430300' },
      { id: '衡阳', name: '衡阳市', geoCode: '430400' },
      { id: '邵阳', name: '邵阳市', geoCode: '430500' },
      { id: '岳阳', name: '岳阳市', geoCode: '430600' },
      { id: '常德', name: '常德市', geoCode: '430700' },
      { id: '张家界', name: '张家界市', geoCode: '430800' },
      { id: '益阳', name: '益阳市', geoCode: '430900' },
      { id: '郴州', name: '郴州市', geoCode: '431000' },
      { id: '永州', name: '永州市', geoCode: '431100' },
      { id: '怀化', name: '怀化市', geoCode: '431200' },
      { id: '娄底', name: '娄底市', geoCode: '431300' },
      { id: '湘西', name: '湘西土家族苗族自治州', geoCode: '433100', type: '自治州' },
    ],
  },
  guangdong: {
    name: '广东省', abbr: '粤', capital: '广州市',
    area: '17.98万km²', population: '12706万', geoCode: '440000',
    cities: [
      { id: '广州', name: '广州市', geoCode: '440100' },
      { id: '韶关', name: '韶关市', geoCode: '440200' },
      { id: '深圳', name: '深圳市', geoCode: '440300' },
      { id: '珠海', name: '珠海市', geoCode: '440400' },
      { id: '汕头', name: '汕头市', geoCode: '440500' },
      { id: '佛山', name: '佛山市', geoCode: '440600' },
      { id: '江门', name: '江门市', geoCode: '440700' },
      { id: '湛江', name: '湛江市', geoCode: '440800' },
      { id: '茂名', name: '茂名市', geoCode: '440900' },
      { id: '肇庆', name: '肇庆市', geoCode: '441200' },
      { id: '惠州', name: '惠州市', geoCode: '441300' },
      { id: '梅州', name: '梅州市', geoCode: '441400' },
      { id: '汕尾', name: '汕尾市', geoCode: '441500' },
      { id: '河源', name: '河源市', geoCode: '441600' },
      { id: '阳江', name: '阳江市', geoCode: '441700' },
      { id: '清远', name: '清远市', geoCode: '441800' },
      { id: '东莞', name: '东莞市', geoCode: '441900' },
      { id: '中山', name: '中山市', geoCode: '442000' },
      { id: '潮州', name: '潮州市', geoCode: '445100' },
      { id: '揭阳', name: '揭阳市', geoCode: '445200' },
      { id: '云浮', name: '云浮市', geoCode: '445300' },
    ],
  },
  guangxi: {
    name: '广西壮族自治区', abbr: '桂', capital: '南宁市',
    area: '23.67万km²', population: '5040万', geoCode: '450000',
    cities: [
      { id: '南宁', name: '南宁市', geoCode: '450100' },
      { id: '柳州', name: '柳州市', geoCode: '450200' },
      { id: '桂林', name: '桂林市', geoCode: '450300' },
      { id: '梧州', name: '梧州市', geoCode: '450400' },
      { id: '北海', name: '北海市', geoCode: '450500' },
      { id: '防城港', name: '防城港市', geoCode: '450600' },
      { id: '钦州', name: '钦州市', geoCode: '450700' },
      { id: '贵港', name: '贵港市', geoCode: '450800' },
      { id: '玉林', name: '玉林市', geoCode: '450900' },
      { id: '百色', name: '百色市', geoCode: '451000' },
      { id: '贺州', name: '贺州市', geoCode: '451100' },
      { id: '河池', name: '河池市', geoCode: '451200' },
      { id: '来宾', name: '来宾市', geoCode: '451300' },
      { id: '崇左', name: '崇左市', geoCode: '451400' },
    ],
  },
  hainan: {
    name: '海南省', abbr: '琼', capital: '海口市',
    area: '3.54万km²', population: '1027万', geoCode: '460000',
    cities: [
      { id: '海口', name: '海口市', geoCode: '460100' },
      { id: '三亚', name: '三亚市', geoCode: '460200' },
      { id: '三沙', name: '三沙市', geoCode: '460300' },
      { id: '儋州', name: '儋州市', geoCode: '460400' },
    ],
  },
  chongqing: {
    name: '重庆市', abbr: '渝', capital: '重庆市',
    area: '8.24万km²', population: '3213万', geoCode: '500000',
    cities: [
      { id: '万州', name: '万州区', geoCode: '500101' },
      { id: '涪陵', name: '涪陵区', geoCode: '500102' },
      { id: '渝中', name: '渝中区', geoCode: '500103' },
      { id: '大渡口', name: '大渡口区', geoCode: '500104' },
      { id: '江北', name: '江北区', geoCode: '500105' },
      { id: '沙坪坝', name: '沙坪坝区', geoCode: '500106' },
      { id: '九龙坡', name: '九龙坡区', geoCode: '500107' },
      { id: '南岸', name: '南岸区', geoCode: '500108' },
      { id: '北碚', name: '北碚区', geoCode: '500109' },
      { id: '綦江', name: '綦江区', geoCode: '500110' },
      { id: '大足', name: '大足区', geoCode: '500111' },
      { id: '渝北', name: '渝北区', geoCode: '500112' },
      { id: '巴南', name: '巴南区', geoCode: '500113' },
      { id: '黔江', name: '黔江区', geoCode: '500114' },
      { id: '长寿', name: '长寿区', geoCode: '500115' },
      { id: '江津', name: '江津区', geoCode: '500116' },
      { id: '合川', name: '合川区', geoCode: '500117' },
      { id: '永川', name: '永川区', geoCode: '500118' },
      { id: '南川', name: '南川区', geoCode: '500119' },
      { id: '璧山', name: '璧山区', geoCode: '500120' },
      { id: '铜梁', name: '铜梁区', geoCode: '500151' },
      { id: '潼南', name: '潼南区', geoCode: '500152' },
      { id: '荣昌', name: '荣昌区', geoCode: '500153' },
      { id: '开州', name: '开州区', geoCode: '500154' },
      { id: '梁平', name: '梁平区', geoCode: '500155' },
      { id: '武隆', name: '武隆区', geoCode: '500156' },
      { id: '城口', name: '城口县', geoCode: '500229' },
      { id: '丰都', name: '丰都县', geoCode: '500230' },
      { id: '垫江', name: '垫江县', geoCode: '500231' },
      { id: '忠县', name: '忠县', geoCode: '500233' },
      { id: '云阳', name: '云阳县', geoCode: '500235' },
      { id: '奉节', name: '奉节县', geoCode: '500236' },
      { id: '巫山', name: '巫山县', geoCode: '500237' },
      { id: '巫溪', name: '巫溪县', geoCode: '500238' },
      { id: '石柱', name: '石柱土家族自治县', geoCode: '500240' },
      { id: '秀山', name: '秀山土家族苗族自治县', geoCode: '500241' },
      { id: '酉阳', name: '酉阳土家族苗族自治县', geoCode: '500242' },
      { id: '彭水', name: '彭水苗族土家族自治县', geoCode: '500243' },
    ],
  },
  sichuan: {
    name: '四川省', abbr: '川', capital: '成都市',
    area: '48.6万km²', population: '8374万', geoCode: '510000',
    cities: [
      { id: '成都', name: '成都市', geoCode: '510100' },
      { id: '自贡', name: '自贡市', geoCode: '510300' },
      { id: '攀枝花', name: '攀枝花市', geoCode: '510400' },
      { id: '泸州', name: '泸州市', geoCode: '510500' },
      { id: '德阳', name: '德阳市', geoCode: '510600' },
      { id: '绵阳', name: '绵阳市', geoCode: '510700' },
      { id: '广元', name: '广元市', geoCode: '510800' },
      { id: '遂宁', name: '遂宁市', geoCode: '510900' },
      { id: '内江', name: '内江市', geoCode: '511000' },
      { id: '乐山', name: '乐山市', geoCode: '511100' },
      { id: '南充', name: '南充市', geoCode: '511300' },
      { id: '眉山', name: '眉山市', geoCode: '511400' },
      { id: '宜宾', name: '宜宾市', geoCode: '511500' },
      { id: '广安', name: '广安市', geoCode: '511600' },
      { id: '达州', name: '达州市', geoCode: '511700' },
      { id: '雅安', name: '雅安市', geoCode: '511800' },
      { id: '巴中', name: '巴中市', geoCode: '511900' },
      { id: '资阳', name: '资阳市', geoCode: '512000' },
      { id: '阿坝', name: '阿坝藏族羌族自治州', geoCode: '513200', type: '自治州' },
      { id: '甘孜', name: '甘孜藏族自治州', geoCode: '513300', type: '自治州' },
      { id: '凉山', name: '凉山彝族自治州', geoCode: '513400', type: '自治州' },
    ],
  },
  guizhou: {
    name: '贵州省', abbr: '黔', capital: '贵阳市',
    area: '17.62万km²', population: '3860万', geoCode: '520000',
    cities: [
      { id: '贵阳', name: '贵阳市', geoCode: '520100' },
      { id: '六盘水', name: '六盘水市', geoCode: '520200' },
      { id: '遵义', name: '遵义市', geoCode: '520300' },
      { id: '安顺', name: '安顺市', geoCode: '520400' },
      { id: '毕节', name: '毕节市', geoCode: '520500' },
      { id: '铜仁', name: '铜仁市', geoCode: '520600' },
      { id: '黔西南', name: '黔西南布依族苗族自治州', geoCode: '522300', type: '自治州' },
      { id: '黔东南', name: '黔东南苗族侗族自治州', geoCode: '522600', type: '自治州' },
      { id: '黔南', name: '黔南布依族苗族自治州', geoCode: '522700', type: '自治州' },
    ],
  },
  yunnan: {
    name: '云南省', abbr: '滇', capital: '昆明市',
    area: '39.41万km²', population: '4680万', geoCode: '530000',
    cities: [
      { id: '昆明', name: '昆明市', geoCode: '530100' },
      { id: '曲靖', name: '曲靖市', geoCode: '530300' },
      { id: '玉溪', name: '玉溪市', geoCode: '530400' },
      { id: '保山', name: '保山市', geoCode: '530500' },
      { id: '昭通', name: '昭通市', geoCode: '530600' },
      { id: '丽江', name: '丽江市', geoCode: '530700' },
      { id: '普洱', name: '普洱市', geoCode: '530800' },
      { id: '临沧', name: '临沧市', geoCode: '530900' },
      { id: '楚雄', name: '楚雄彝族自治州', geoCode: '532300', type: '自治州' },
      { id: '红河', name: '红河哈尼族彝族自治州', geoCode: '532500', type: '自治州' },
      { id: '文山', name: '文山壮族苗族自治州', geoCode: '532600', type: '自治州' },
      { id: '西双版纳', name: '西双版纳傣族自治州', geoCode: '532800', type: '自治州' },
      { id: '大理', name: '大理白族自治州', geoCode: '532900', type: '自治州' },
      { id: '德宏', name: '德宏傣族景颇族自治州', geoCode: '533100', type: '自治州' },
      { id: '怒江', name: '怒江傈僳族自治州', geoCode: '533300', type: '自治州' },
      { id: '迪庆', name: '迪庆藏族自治州', geoCode: '533400', type: '自治州' },
    ],
  },
  xizang: {
    name: '西藏自治区', abbr: '藏', capital: '拉萨市',
    area: '122.8万km²', population: '365万', geoCode: '540000',
    cities: [
      { id: '拉萨', name: '拉萨市', geoCode: '540100' },
      { id: '日喀则', name: '日喀则市', geoCode: '540200' },
      { id: '昌都', name: '昌都市', geoCode: '540300' },
      { id: '林芝', name: '林芝市', geoCode: '540400' },
      { id: '山南', name: '山南市', geoCode: '540500' },
      { id: '那曲', name: '那曲市', geoCode: '540600' },
      { id: '阿里', name: '阿里地区', geoCode: '542500', type: '地区' },
    ],
  },
  shaanxi: {
    name: '陕西省', abbr: '陕', capital: '西安市',
    area: '20.56万km²', population: '3956万', geoCode: '610000',
    cities: [
      { id: '西安', name: '西安市', geoCode: '610100' },
      { id: '铜川', name: '铜川市', geoCode: '610200' },
      { id: '宝鸡', name: '宝鸡市', geoCode: '610300' },
      { id: '咸阳', name: '咸阳市', geoCode: '610400' },
      { id: '渭南', name: '渭南市', geoCode: '610500' },
      { id: '延安', name: '延安市', geoCode: '610600' },
      { id: '汉中', name: '汉中市', geoCode: '610700' },
      { id: '榆林', name: '榆林市', geoCode: '610800' },
      { id: '安康', name: '安康市', geoCode: '610900' },
      { id: '商洛', name: '商洛市', geoCode: '611000' },
    ],
  },
  gansu: {
    name: '甘肃省', abbr: '甘', capital: '兰州市',
    area: '45.44万km²', population: '2490万', geoCode: '620000',
    cities: [
      { id: '兰州', name: '兰州市', geoCode: '620100' },
      { id: '嘉峪关', name: '嘉峪关市', geoCode: '620200' },
      { id: '金昌', name: '金昌市', geoCode: '620300' },
      { id: '白银', name: '白银市', geoCode: '620400' },
      { id: '天水', name: '天水市', geoCode: '620500' },
      { id: '武威', name: '武威市', geoCode: '620600' },
      { id: '张掖', name: '张掖市', geoCode: '620700' },
      { id: '平凉', name: '平凉市', geoCode: '620800' },
      { id: '酒泉', name: '酒泉市', geoCode: '620900' },
      { id: '庆阳', name: '庆阳市', geoCode: '621000' },
      { id: '定西', name: '定西市', geoCode: '621100' },
      { id: '陇南', name: '陇南市', geoCode: '621200' },
      { id: '临夏', name: '临夏回族自治州', geoCode: '622900', type: '自治州' },
      { id: '甘南', name: '甘南藏族自治州', geoCode: '623000', type: '自治州' },
    ],
  },
  qinghai: {
    name: '青海省', abbr: '青', capital: '西宁市',
    area: '72.23万km²', population: '595万', geoCode: '630000',
    cities: [
      { id: '西宁', name: '西宁市', geoCode: '630100' },
      { id: '海东', name: '海东市', geoCode: '630200' },
      { id: '海北', name: '海北藏族自治州', geoCode: '632200', type: '自治州' },
      { id: '黄南', name: '黄南藏族自治州', geoCode: '632300', type: '自治州' },
      { id: '海南', name: '海南藏族自治州', geoCode: '632500', type: '自治州' },
      { id: '果洛', name: '果洛藏族自治州', geoCode: '632600', type: '自治州' },
      { id: '玉树', name: '玉树藏族自治州', geoCode: '632700', type: '自治州' },
      { id: '海西', name: '海西蒙古族藏族自治州', geoCode: '632800', type: '自治州' },
    ],
  },
  ningxia: {
    name: '宁夏回族自治区', abbr: '宁', capital: '银川市',
    area: '6.64万km²', population: '730万', geoCode: '640000',
    cities: [
      { id: '银川', name: '银川市', geoCode: '640100' },
      { id: '石嘴山', name: '石嘴山市', geoCode: '640200' },
      { id: '吴忠', name: '吴忠市', geoCode: '640300' },
      { id: '固原', name: '固原市', geoCode: '640400' },
      { id: '中卫', name: '中卫市', geoCode: '640500' },
    ],
  },
  xinjiang: {
    name: '新疆维吾尔自治区', abbr: '新', capital: '乌鲁木齐市',
    area: '166.49万km²', population: '2590万', geoCode: '650000',
    cities: [
      { id: '乌鲁木齐', name: '乌鲁木齐市', geoCode: '650100' },
      { id: '克拉玛依', name: '克拉玛依市', geoCode: '650200' },
      { id: '吐鲁番', name: '吐鲁番市', geoCode: '650400' },
      { id: '哈密', name: '哈密市', geoCode: '650500' },
      { id: '昌吉', name: '昌吉回族自治州', geoCode: '652300', type: '自治州' },
      { id: '博尔塔拉', name: '博尔塔拉蒙古自治州', geoCode: '652700', type: '自治州' },
      { id: '巴音郭楞', name: '巴音郭楞蒙古自治州', geoCode: '652800', type: '自治州' },
      { id: '阿克苏', name: '阿克苏地区', geoCode: '652900', type: '地区' },
      { id: '克孜勒苏', name: '克孜勒苏柯尔克孜自治州', geoCode: '653000', type: '自治州' },
      { id: '喀什', name: '喀什地区', geoCode: '653100', type: '地区' },
      { id: '和田', name: '和田地区', geoCode: '653200', type: '地区' },
      { id: '伊犁', name: '伊犁哈萨克自治州', geoCode: '654000', type: '自治州' },
      { id: '塔城', name: '塔城地区', geoCode: '654200', type: '地区' },
      { id: '阿勒泰', name: '阿勒泰地区', geoCode: '654300', type: '地区' },
    ],
  },
  taiwan: {
    name: '台湾省', abbr: '台', capital: '台北市',
    area: '3.6万km²', population: '2350万', geoCode: '710000',
    cities: [],
  },
  xianggang: {
    name: '香港特别行政区', abbr: '港', capital: '香港',
    area: '0.11万km²', population: '750万', geoCode: '810000',
    cities: [
      { id: '中西区', name: '中西区', geoCode: '810001' },
      { id: '湾仔', name: '湾仔区', geoCode: '810002' },
      { id: '东区', name: '东区', geoCode: '810003' },
      { id: '南区', name: '南区', geoCode: '810004' },
      { id: '油尖旺', name: '油尖旺区', geoCode: '810005' },
      { id: '深水埗', name: '深水埗区', geoCode: '810006' },
      { id: '九龙城', name: '九龙城区', geoCode: '810007' },
      { id: '黄大仙', name: '黄大仙区', geoCode: '810008' },
      { id: '观塘', name: '观塘区', geoCode: '810009' },
      { id: '荃湾', name: '荃湾区', geoCode: '810010' },
      { id: '屯门', name: '屯门区', geoCode: '810011' },
      { id: '元朗', name: '元朗区', geoCode: '810012' },
      { id: '北区', name: '北区', geoCode: '810013' },
      { id: '大埔', name: '大埔区', geoCode: '810014' },
      { id: '西贡', name: '西贡区', geoCode: '810015' },
      { id: '沙田', name: '沙田区', geoCode: '810016' },
      { id: '葵青', name: '葵青区', geoCode: '810017' },
      { id: '离岛', name: '离岛区', geoCode: '810018' },
    ],
  },
  aomen: {
    name: '澳门特别行政区', abbr: '澳', capital: '澳门',
    area: '0.0033万km²', population: '70万', geoCode: '820000',
    cities: [
      { id: '花地玛堂区', name: '花地玛堂区', geoCode: '820001' },
      { id: '花王堂区', name: '花王堂区', geoCode: '820002' },
      { id: '望德堂区', name: '望德堂区', geoCode: '820003' },
      { id: '大堂区', name: '大堂区', geoCode: '820004' },
      { id: '风顺堂区', name: '风顺堂区', geoCode: '820005' },
      { id: '嘉模堂区', name: '嘉模堂区', geoCode: '820006' },
      { id: '路凼填海区', name: '路氹填海区', geoCode: '820007' },
    ],
  },
}

// ============================================================
// 快速查找表：城市名 → (provinceId, geoCode)
// ============================================================
const cityLookup: Map<string, { provinceId: string; provinceName: string; geoCode: string; name: string; type: string }> = new Map()

for (const [provId, prov] of Object.entries(provinceMeta)) {
  for (const city of prov.cities) {
    cityLookup.set(city.id, {
      provinceId: provId,
      provinceName: prov.name,
      geoCode: city.geoCode,
      name: city.name,
      type: city.type || '地级市',
    })
  }
}

export function getCity(cityId: string): CityOverview | null {
  const info = cityLookup.get(cityId)
  if (!info) return null

  // try to get detailed data
  const detail = citiesDetailData[cityId]

  return {
    id: cityId,
    name: info.name,
    provinceId: info.provinceId,
    provinceName: info.provinceName,
    type: info.type,
    area: detail?.area || '',
    population: detail?.population || '',
    gdp: detail?.gdp || '',
    districts: detail?.districts || '',
    geoCode: info.geoCode,
  }
}

export function findProvinceByGeoCodeName(name: string): string | null {
  const clean = name.replace('省', '').replace('自治区', '').replace('市', '').replace('特别行政区', '')
  for (const [id, meta] of Object.entries(provinceMeta)) {
    const provClean = meta.name.replace('省', '').replace('自治区', '').replace('市', '').replace('特别行政区', '')
    if (provClean === clean || provClean.includes(clean) || clean.includes(provClean)) {
      return id
    }
  }
  return null
}

// ============================================================
// 城市详细信息（逐步扩充）
// ============================================================
const citiesDetailData: Record<string, { area?: string; population?: string; gdp?: string; districts?: string }> = {
  抚州: { area: '1.88万km²', population: '356万', gdp: '约1800亿元(2023)', districts: '2区9县' },
  南昌: { area: '0.74万km²', population: '656万', gdp: '约7400亿元(2023)', districts: '6区3县' },
  赣州: { area: '3.94万km²', population: '898万', gdp: '约4500亿元(2023)', districts: '3区14县1县级市' },
  九江: { area: '1.91万km²', population: '460万', gdp: '约3800亿元(2023)', districts: '3区7县3县级市' },
  景德镇: { area: '0.53万km²', population: '162万', gdp: '约1100亿元(2023)', districts: '2区1县1县级市' },
  萍乡: { area: '0.38万km²', population: '180万', gdp: '约1100亿元(2023)', districts: '2区3县' },
  新余: { area: '0.32万km²', population: '120万', gdp: '约1300亿元(2023)', districts: '1区1县' },
  鹰潭: { area: '0.36万km²', population: '115万', gdp: '约1200亿元(2023)', districts: '2区1县级市' },
  吉安: { area: '2.53万km²', population: '442万', gdp: '约2700亿元(2023)', districts: '2区10县1县级市' },
  宜春: { area: '1.87万km²', population: '550万', gdp: '约3500亿元(2023)', districts: '1区6县3县级市' },
  上饶: { area: '2.28万km²', population: '649万', gdp: '约3400亿元(2023)', districts: '3区8县1县级市' },
}

// ============================================================
// 模块元数据
// ============================================================
export const moduleMeta: Record<string, { name: string; icon: string }> = {
  geography: { name: '地理概览', icon: '🗺️' },
  history: { name: '历史沿革', icon: '📜' },
  celebrities: { name: '文化名人', icon: '👤' },
  attractions: { name: '名胜古迹', icon: '🏛️' },
  specialties: { name: '特色风物', icon: '🍊' },
  economy: { name: '人口经济', icon: '📊' },
}

// ============================================================
// 省份主题（动态背景 & 代表元素）
// ============================================================
export interface ProvinceTheme {
  gradient: string
  items: string
  colors: string[]
}

export const provinceThemes: Record<string, ProvinceTheme> = {
  beijing: {
    gradient: 'linear-gradient(135deg, #8B1A1A 0%, #B22222 40%, #DAA520 100%)',
    items: '故宫·长城 | 北京烤鸭 | 京剧',
    colors: ['#8B1A1A', '#DAA520', '#DC143C'],
  },
  tianjin: {
    gradient: 'linear-gradient(135deg, #1E5F8A 0%, #2980B9 50%, #F39C12 100%)',
    items: '天津之眼 | 狗不理包子 | 相声',
    colors: ['#1E5F8A', '#F39C12', '#E74C3C'],
  },
  hebei: {
    gradient: 'linear-gradient(135deg, #2D5A27 0%, #5B8C5A 50%, #D4A574 100%)',
    items: '承德避暑山庄 | 驴肉火烧 | 赵州桥',
    colors: ['#2D5A27', '#D4A574', '#8B7355'],
  },
  shanxi: {
    gradient: 'linear-gradient(135deg, #8B6914 0%, #DAA520 40%, #8B0000 100%)',
    items: '平遥古城 | 刀削面 | 晋商票号',
    colors: ['#8B6914', '#8B0000', '#DAA520'],
  },
  neimenggu: {
    gradient: 'linear-gradient(135deg, #228B22 0%, #4CAF50 40%, #87CEEB 100%)',
    items: '呼伦贝尔草原 | 烤全羊 | 那达慕',
    colors: ['#228B22', '#87CEEB', '#DAA520'],
  },
  liaoning: {
    gradient: 'linear-gradient(135deg, #1B3A5C 0%, #2E5C8A 50%, #C0392B 100%)',
    items: '沈阳故宫 | 老边饺子 | 二人转',
    colors: ['#1B3A5C', '#C0392B', '#DAA520'],
  },
  jilin: {
    gradient: 'linear-gradient(135deg, #F5F5F0 0%, #B0C4DE 30%, #228B22 100%)',
    items: '长白山天池 | 冷面 | 人参',
    colors: ['#B0C4DE', '#228B22', '#F5F5F0'],
  },
  heilongjiang: {
    gradient: 'linear-gradient(135deg, #B0C4DE 0%, #E8EEF2 30%, #1E90FF 100%)',
    items: '冰雪大世界 | 哈尔滨红肠 | 冰雕',
    colors: ['#B0C4DE', '#1E90FF', '#E8EEF2'],
  },
  shanghai: {
    gradient: 'linear-gradient(135deg, #0D1B2A 0%, #1B3A5C 40%, #DAA520 100%)',
    items: '外滩·东方明珠 | 小笼包 | 沪剧',
    colors: ['#0D1B2A', '#DAA520', '#DC143C'],
  },
  jiangsu: {
    gradient: 'linear-gradient(135deg, #2E7D32 0%, #66BB6A 40%, #E8D5B7 100%)',
    items: '苏州园林 | 盐水鸭 | 昆曲',
    colors: ['#2E7D32', '#E8D5B7', '#1976D2'],
  },
  zhejiang: {
    gradient: 'linear-gradient(135deg, #1B5E20 0%, #388E3C 40%, #4FC3F7 100%)',
    items: '西湖 | 龙井茶 | 越剧',
    colors: ['#1B5E20', '#4FC3F7', '#DAA520'],
  },
  anhui: {
    gradient: 'linear-gradient(135deg, #4A6741 0%, #6B8E6B 40%, #2C1810 100%)',
    items: '黄山 | 臭鳜鱼 | 黄梅戏',
    colors: ['#4A6741', '#2C1810', '#DAA520'],
  },
  fujian: {
    gradient: 'linear-gradient(135deg, #00695C 0%, #00897B 40%, #8B4513 100%)',
    items: '土楼 | 武夷岩茶 | 南音',
    colors: ['#00695C', '#8B4513', '#2196F3'],
  },
  jiangxi: {
    gradient: 'linear-gradient(135deg, #1E5F3A 0%, #2E7D32 40%, #1565C0 100%)',
    items: '庐山 | 景德镇瓷器 | 汤显祖',
    colors: ['#1E5F3A', '#1565C0', '#DAA520'],
  },
  shandong: {
    gradient: 'linear-gradient(135deg, #BF360C 0%, #E64A19 40%, #FFB300 100%)',
    items: '泰山·孔庙 | 煎饼卷大葱 | 孔子',
    colors: ['#BF360C', '#FFB300', '#2E7D32'],
  },
  henan: {
    gradient: 'linear-gradient(135deg, #6D4C41 0%, #8D6E63 40%, #FFB300 100%)',
    items: '少林寺 | 烩面 | 豫剧',
    colors: ['#6D4C41', '#FFB300', '#DC143C'],
  },
  hubei: {
    gradient: 'linear-gradient(135deg, #0D47A1 0%, #1976D2 40%, #E91E63 100%)',
    items: '黄鹤楼 | 热干面 | 屈原',
    colors: ['#0D47A1', '#E91E63', '#DAA520'],
  },
  hunan: {
    gradient: 'linear-gradient(135deg, #BF360C 0%, #D84315 40%, #2E7D32 100%)',
    items: '张家界 | 剁椒鱼头 | 湘绣',
    colors: ['#BF360C', '#2E7D32', '#DAA520'],
  },
  guangdong: {
    gradient: 'linear-gradient(135deg, #0D47A1 0%, #1565C0 40%, #C62828 100%)',
    items: '广州塔 | 早茶 | 粤剧',
    colors: ['#0D47A1', '#C62828', '#DAA520'],
  },
  guangxi: {
    gradient: 'linear-gradient(135deg, #1B5E20 0%, #388E3C 40%, #8BC34A 100%)',
    items: '桂林山水 | 螺蛳粉 | 刘三姐山歌',
    colors: ['#1B5E20', '#8BC34A', '#FF9800'],
  },
  hainan: {
    gradient: 'linear-gradient(135deg, #006064 0%, #00ACC1 40%, #FF8F00 100%)',
    items: '天涯海角 | 文昌鸡 | 椰风海韵',
    colors: ['#006064', '#00ACC1', '#FF8F00'],
  },
  chongqing: {
    gradient: 'linear-gradient(135deg, #4A148C 0%, #7B1FA2 30%, #D84315 100%)',
    items: '洪崖洞 | 重庆火锅 | 长江三峡',
    colors: ['#4A148C', '#D84315', '#FFB300'],
  },
  sichuan: {
    gradient: 'linear-gradient(135deg, #1B5E20 0%, #388E3C 40%, #D84315 100%)',
    items: '九寨沟 | 火锅·川菜 | 大熊猫',
    colors: ['#1B5E20', '#D84315', '#E91E63'],
  },
  guizhou: {
    gradient: 'linear-gradient(135deg, #00695C 0%, #00897B 40%, #BF360C 100%)',
    items: '黄果树瀑布 | 茅台·酸汤鱼 | 侗族大歌',
    colors: ['#00695C', '#BF360C', '#8BC34A'],
  },
  yunnan: {
    gradient: 'linear-gradient(135deg, #0D47A1 0%, #1976D2 30%, #8BC34A 100%)',
    items: '洱海·石林 | 普洱茶·过桥米线 | 东巴文化',
    colors: ['#0D47A1', '#8BC34A', '#FF9800'],
  },
  xizang: {
    gradient: 'linear-gradient(135deg, #B71C1C 0%, #D32F2F 30%, #0D47A1 100%)',
    items: '布达拉宫 | 酥油茶·青稞酒 | 唐卡',
    colors: ['#B71C1C', '#0D47A1', '#DAA520'],
  },
  shaanxi: {
    gradient: 'linear-gradient(135deg, #BF360C 0%, #D84315 40%, #FFB300 100%)',
    items: '兵马俑 | 肉夹馍·凉皮 | 秦腔',
    colors: ['#BF360C', '#FFB300', '#5D4037'],
  },
  gansu: {
    gradient: 'linear-gradient(135deg, #E65100 0%, #EF6C00 40%, #1B5E20 100%)',
    items: '莫高窟 | 兰州牛肉面 | 丝路文化',
    colors: ['#E65100', '#1B5E20', '#FFB300'],
  },
  qinghai: {
    gradient: 'linear-gradient(135deg, #01579B 0%, #0288D1 40%, #8BC34A 100%)',
    items: '青海湖 | 手抓羊肉 | 塔尔寺',
    colors: ['#01579B', '#8BC34A', '#DAA520'],
  },
  ningxia: {
    gradient: 'linear-gradient(135deg, #BF360C 0%, #D84315 40%, #FFB300 100%)',
    items: '西夏王陵 | 枸杞·羊肉 | 回族花儿',
    colors: ['#BF360C', '#FFB300', '#8B0000'],
  },
  xinjiang: {
    gradient: 'linear-gradient(135deg, #E65100 0%, #FF8F00 40%, #6A1B9A 100%)',
    items: '天山天池 | 羊肉串·大盘鸡 | 木卡姆',
    colors: ['#E65100', '#6A1B9A', '#8BC34A'],
  },
  taiwan: {
    gradient: 'linear-gradient(135deg, #00695C 0%, #00897B 40%, #2196F3 100%)',
    items: '日月潭 | 凤梨酥 | 歌仔戏',
    colors: ['#00695C', '#2196F3', '#FFB300'],
  },
  xianggang: {
    gradient: 'linear-gradient(135deg, #0D1B2A 0%, #1B3A5C 40%, #DAA520 100%)',
    items: '维多利亚港 | 虾饺·烧鹅 | 功夫电影',
    colors: ['#0D1B2A', '#DAA520', '#DC143C'],
  },
  aomen: {
    gradient: 'linear-gradient(135deg, #1B5E20 0%, #00695C 40%, #DAA520 100%)',
    items: '大三巴牌坊 | 葡挞·猪扒包 | 粤剧',
    colors: ['#1B5E20', '#DAA520', '#C62828'],
  },
}
