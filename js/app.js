const MANDATES_DATA = [
  { no: "2.1", icon: "compass", text: "พิจารณา กลั่นกรองการกำหนดข้อเสนอยุทธศาสตร์ แนวทางการจัดการศึกษาในจังหวัดพระนครศรีอยุธยา" },
  { no: "2.2", icon: "file-check-2", text: "พิจารณา กลั่นกรองแผนพัฒนาการศึกษาของจังหวัดและแผนปฏิบัติการด้านการศึกษาจังหวัดพระนครศรีอยุธยา" },
  { no: "2.3", icon: "clipboard-list", text: "พิจารณา กลั่นกรองแผนปฏิบัติการประจำปีของสำนักงานเขตพื้นที่การศึกษา" },
  { no: "2.4", icon: "activity", text: "กำกับ ดูแล เร่งรัด ติดตามและประเมินผลเกี่ยวกับการบริหารจัดการศึกษาของหน่วยงานการศึกษาในสังกัดกระทรวงศึกษาธิการ" },
  { no: "2.5", icon: "database", text: "กำกับ ดูแล การจัดระบบ ส่งเสริมให้มีการวิเคราะห์ข้อมูลสารสนเทศด้านคุณภาพการศึกษาของส่วนราชการ หรือหน่วยงานในสังกัดกระทรวงศึกษาธิการในจังหวัด" },
  { no: "2.6", icon: "target", text: "พิจารณาให้ความเห็นชอบกรอบการประเมินผลการปฏิบัติงาน และการกำหนดตัวชี้วัดร่วมในการดำเนินงานของส่วนราชการหรือหน่วยงาน และสถานศึกษาในสังกัดกระทรวงศึกษาธิการในจังหวัดพระนครศรีอยุธยา" },
  { no: "2.7", icon: "wallet", text: "พิจารณาและให้ความเห็นชอบเกี่ยวกับการวิเคราะห์ ติดตามการใช้จ่ายงบประมาณ และข้อเสนอแนะการบริหารงบประมาณของส่วนราชการหรือหน่วยงานในสังกัดกระทรวงศึกษาธิการในจังหวัด" },
  { no: "2.8", icon: "briefcase", text: "ปฏิบัติหน้าที่อื่นตามที่คณะกรรมการศึกษาธิการจังหวัดพระนครศรีอยุธยามอบหมาย" },
];

const COMMITTEE_MEMBERS = [
  { no: "1.1", name: "นายบูรพาทิศ พลอยสุวรรณ์", title: "กรรมการใน กศจ.", role: "ประธานอนุกรรมการ", group: "chair" },
  { no: "1.2", name: "นายประจวบโชค สร้อยสม", title: "กรรมการใน กศจ.", role: "อนุกรรมการ", group: "member" },
  { no: "1.3", name: "นายสุชีพ บุญวงษ์", title: "กรรมการใน กศจ.", role: "อนุกรรมการ", group: "member" },
  { no: "1.4", name: "ผู้อำนวยการสำนักงานเขตพื้นที่การศึกษามัธยมศึกษาพระนครศรีอยุธยา", title: "ผู้แทนหน่วยงานการศึกษา", role: "อนุกรรมการ", group: "member" },
  { no: "1.5", name: "นางจุไรรัตน์ เอิบกมล", title: "ผู้อำนวยการโรงเรียนอนุบาลพระนครศรีอยุธยา", role: "อนุกรรมการ", group: "member" },
  { no: "1.6", name: "นางสาวจุฬาลักษณ์ ศาสตร์สาระ", title: "ผู้ทรงคุณวุฒิ", role: "อนุกรรมการ", group: "member" },
  { no: "1.7", name: "นายไพล็อต บุศราคำ", title: "ผู้ทรงคุณวุฒิ", role: "อนุกรรมการ", group: "member" },
  { no: "1.8", name: "นายประจวบ เงินเหรียญ", title: "ผู้ทรงคุณวุฒิ", role: "อนุกรรมการ", group: "member" },
  { no: "1.9", name: "ศึกษาธิการจังหวัดพระนครศรีอยุธยา", title: "สำนักงานศึกษาธิการจังหวัดพระนครศรีอยุธยา", role: "อนุกรรมการและเลขานุการ", group: "secretariat" },
  { no: "1.10", name: "รองศึกษาธิการจังหวัดพระนครศรีอยุธยา", title: "สำนักงานศึกษาธิการจังหวัดพระนครศรีอยุธยา", role: "ผู้ช่วยเลขานุการ", group: "secretariat" },
  { no: "1.11", name: "ผู้อำนวยการกลุ่มนโยบายและแผน", title: "สำนักงานศึกษาธิการจังหวัดพระนครศรีอยุธยา", role: "ผู้ช่วยเลขานุการ", group: "secretariat" },
];

const MISSIONS_DATA = [
  "ส่งเสริมการจัดการศึกษาเพื่อพัฒนาผู้เรียนให้มีคุณธรรม จริยธรรม มีความรักและภาคภูมิใจในประวัติศาสตร์ ศิลปวัฒนธรรม และอัตลักษณ์ความเป็นอยุธยา",
  "พัฒนาคุณภาพผู้เรียนให้มีสมรรถนะและทักษะที่จำเป็นในโลกยุคใหม่ ส่งเสริมการใช้เทคโนโลยี นวัตกรรม และการพัฒนาทักษะอาชีพ",
  "ส่งเสริมการพัฒนาศักยภาพผู้เรียนและประชากรทุกช่วงวัย ให้มีคุณภาพ และสามารถเรียนรู้ได้ตลอดชีวิต",
  "สร้างโอกาสและความเสมอภาคทางการศึกษาอย่างทั่วถึง เท่าเทียม เหมาะสม ตามศักยภาพผู้เรียนและประชาชนทุกช่วงวัย",
  "ส่งเสริมการจัดการศึกษาตามหลักปรัชญาของเศรษฐกิจพอเพียง การอนุรักษ์สิ่งแวดล้อม และการสร้างความตระหนักด้านการพัฒนาที่ยั่งยืน",
  "บริหารการจัดการศึกษาแบบบูรณาการทุกระดับ ทุกพื้นที่ ด้วยกลไกเครือข่ายทางการศึกษา โดยใช้ข้อมูล เทคโนโลยี และนวัตกรรม เชื่อมโยงการทำงานของทุกภาคส่วนอย่างมีประสิทธิภาพ",
];

const GOALS_DATA = [
  "ผู้เรียนมีคุณธรรม จริยธรรม รักและภาคภูมิใจในประวัติศาสตร์ ศิลปวัฒนธรรม และอัตลักษณ์ความเป็นอยุธยา พร้อมสืบสานและต่อยอดคุณค่าท้องถิ่นอย่างสร้างสรรค์",
  "ผู้เรียนมีคุณภาพ มีสมรรถนะและทักษะที่จำเป็นในโลกยุคใหม่ สามารถใช้เทคโนโลยีและนวัตกรรมในการเรียนรู้และการดำรงชีวิต มีทักษะอาชีพและพร้อมต่อการประกอบอาชีพ",
  "ผู้เรียนและประชากรทุกช่วงวัยได้รับการพัฒนาอย่างเต็มศักยภาพ มีคุณภาพ พร้อมเรียนรู้และพัฒนาตนเองได้ตลอดชีวิต",
  "ผู้เรียนและประชากรทุกช่วงวัยได้รับโอกาสทางการศึกษาอย่างทั่วถึงและเท่าเทียม สามารถเข้าถึงการศึกษาที่เหมาะสมตามศักยภาพและความต้องการ",
  "ผู้เรียนและประชากรทุกช่วงวัยมีความรู้ ความเข้าใจ และสามารถดำรงชีวิตตามหลักปรัชญาของเศรษฐกิจพอเพียง มีจิตสำนึกในการอนุรักษ์สิ่งแวดล้อม และมีส่วนร่วมในการพัฒนาที่ยั่งยืน",
  "จังหวัดมีระบบบริหารจัดการศึกษาแบบบูรณาการที่มีประสิทธิภาพ เชื่อมโยงการทำงานทุกระดับและทุกพื้นที่ ผ่านกลไกเครือข่ายทางการศึกษา โดยใช้ข้อมูล เทคโนโลยี และนวัตกรรมในการบริหารจัดการ",
];

const STRATEGIC_ISSUES = [
  {
    id: 1,
    title: "เสริมสร้างความมั่นคงทางการศึกษาบนพื้นฐานคุณธรรมและอัตลักษณ์อยุธยา",
    goal: "ผู้เรียนมีคุณธรรม จริยธรรม รักและภาคภูมิใจในประวัติศาสตร์ ศิลปวัฒนธรรม และอัตลักษณ์ความเป็นอยุธยา พร้อมสืบสานและต่อยอดคุณค่าท้องถิ่นอย่างสร้างสรรค์",
    strategies: [
      "ส่งเสริม สนับสนุนการจัดการศึกษาเพื่อเสริมสร้างให้เป็นพลเมืองที่ดี มีคุณธรรม มีวินัย มีความภูมิใจในชาติ มีความจงรักภักดีต่อสถาบันหลักของชาติ และการปกครองในระบอบประชาธิปไตยอันมีพระมหากษัตริย์ทรงเป็นประมุข",
      "ส่งเสริม สนับสนุนการจัดการเรียนรู้และกิจกรรมเพื่อปลูกฝังคุณธรรมและจริยธรรมให้ผู้เรียนนำไปปฏิบัติในชีวิตประจำวัน พร้อมทั้งติดตามและประเมินผลผ่านการประเมินคุณธรรม จริยธรรมตามเกณฑ์ที่กำหนด",
      "ส่งเสริม สนับสนุนการจัดการเรียนรู้ด้านประวัติศาสตร์ ศิลปวัฒนธรรม ภูมิปัญญา และอัตลักษณ์ความเป็นอยุธยา",
      "ส่งเสริม สนับสนุนให้ผู้เรียนมีส่วนร่วมในการสร้างสรรค์ผลงานและต่อยอดคุณค่าของภูมิปัญญา ศิลปวัฒนธรรม และอัตลักษณ์ท้องถิ่น เพื่อเสริมสร้างความภาคภูมิใจในความเป็นอยุธยา",
      "ส่งเสริม สนับสนุนการจัดการศึกษาเพื่อสร้างความปลอดภัย ป้องกันและแก้ไขปัญหายาเสพติด ภัยคุกคามรูปแบบใหม่ (ยาเสพติด ภัยไซเบอร์ ภัยพิบัติธรรมชาติ โรคอุบัติใหม่ ฯลฯ)",
    ],
  },
  {
    id: 2,
    title: "พัฒนากำลังคนเพื่อรองรับความสามารถในการแข่งขันของประเทศ",
    goal: "ผู้เรียนมีคุณภาพ มีสมรรถนะและทักษะที่จำเป็นในโลกยุคใหม่ สามารถใช้เทคโนโลยีและนวัตกรรมในการเรียนรู้และการดำรงชีวิต มีทักษะอาชีพและพร้อมต่อการประกอบอาชีพ",
    strategies: [
      "พัฒนาผู้เรียนให้มีสมรรถนะและทักษะที่จำเป็นในโลกยุคใหม่ผ่านการจัดการเรียนรู้ที่เน้นการลงมือปฏิบัติ (Active Learning)",
      "ส่งเสริมให้ผู้เรียนประยุกต์ใช้เทคโนโลยีและนวัตกรรมในการเรียนรู้และการดำรงชีวิตอย่างสร้างสรรค์และรู้เท่าทันเทคโนโลยี",
      "พัฒนาสมรรถนะและทักษะที่จำเป็นต่อการประกอบอาชีพในอนาคต (Future Skills) ให้สอดคล้องกับความถนัดและความสนใจของผู้เรียน สอดคล้องกับความต้องการของตลาดแรงงาน และตอบสนองภาคอุตสาหกรรม",
      "พัฒนาความร่วมมือของภาคีเครือข่ายองค์กรภาครัฐ ภาคเอกชน และสถานประกอบการ เพื่อสนับสนุนการมีงานทำและรายได้ระหว่างเรียนของผู้เรียน (Learn to Earn)",
      "ส่งเสริมระบบธนาคารหน่วยกิตการเทียบโอนความรู้ ทักษะ ความชำนาญ และประสบการณ์ที่สอดคล้องกับรายวิชาตามหลักสูตรมาเป็นหน่วยกิตการศึกษา (Credit Bank)",
    ],
  },
  {
    id: 3,
    title: "พัฒนาและเสริมสร้างศักยภาพทรัพยากรมนุษย์ให้มีคุณภาพ",
    goal: "ผู้เรียนและประชากรทุกช่วงวัยได้รับการพัฒนาอย่างเต็มศักยภาพ มีคุณภาพ พร้อมเรียนรู้และพัฒนาตนเองได้ตลอดชีวิต",
    strategies: [
      "ส่งเสริมให้ผู้เรียนมีทักษะการเรียนรู้ และพัฒนาศักยภาพตามพหุปัญญาผ่านการเรียนรู้ในรูปแบบที่หลากหลาย รองรับโลกยุคใหม่",
      "ส่งเสริมการจัดการเรียนรู้เพื่อพัฒนาผู้เรียนให้เต็มตามศักยภาพ สอดคล้องกับความถนัดและความสนใจของแต่ละบุคคล",
      "ส่งเสริมให้ประชากรทุกช่วงวัยพัฒนาความรู้และทักษะที่จำเป็นต่อการดำรงชีวิตและการพัฒนาตนเองอย่างเหมาะสมตามช่วงวัย",
      "พัฒนาครูและบุคลากรทางการศึกษาให้มีสมรรถนะตามมาตรฐานวิชาชีพ และทักษะความรู้ที่จำเป็นในการจัดการเรียนรู้อย่างมีประสิทธิภาพ",
      "ส่งเสริมให้มีการใช้ปัญญาประดิษฐ์ (AI) เข้ามาสนับสนุนการจัดการเรียนการสอน",
    ],
  },
  {
    id: 4,
    title: "สร้างโอกาส ความเสมอภาค และความเท่าเทียมทางการศึกษา",
    goal: "ผู้เรียนและประชากรทุกช่วงวัยได้รับโอกาสทางการศึกษาอย่างทั่วถึงและเท่าเทียม สามารถเข้าถึงการศึกษาที่เหมาะสมตามศักยภาพและความต้องการ",
    strategies: [
      "ส่งเสริมและสนับสนุนการจัดการศึกษาให้ผู้เรียนทุกช่วงวัย สามารถเข้าถึงการศึกษาอย่างทั่วถึง เสมอภาคและเท่าเทียม",
      "ส่งเสริมเด็กพิการ เด็กด้อยโอกาส ผู้เรียนกลุ่มเป้าหมายพิเศษ และกลุ่มเปราะบางให้ได้รับการพัฒนาและการศึกษาที่มีคุณภาพตรงตามศักยภาพของแต่ละบุคคล",
      "พัฒนาแหล่งเรียนรู้และส่งเสริมการเข้าถึงโอกาสการเรียนรู้ที่หลากหลาย เพื่อให้ประชากรทุกช่วงวัยสามารถเรียนรู้ได้อย่างต่อเนื่องตลอดชีวิต",
      "ส่งเสริม สนับสนุน ความร่วมมือระหว่างภาครัฐ ภาคเอกชน ภาควิชาการ ภาคประชาสังคม และภาคประชาชนในการจัดการศึกษา",
    ],
  },
  {
    id: 5,
    title: "ส่งเสริมการศึกษาสู่การพัฒนาที่ยั่งยืนบนพื้นฐานหลักปรัชญาของเศรษฐกิจพอเพียง",
    goal: "ผู้เรียนและประชากรทุกช่วงวัยมีความรู้ ความเข้าใจ และสามารถดำรงชีวิตตามหลักปรัชญาของเศรษฐกิจพอเพียง มีจิตสำนึกในการอนุรักษ์สิ่งแวดล้อม และมีส่วนร่วมในการพัฒนาที่ยั่งยืน",
    strategies: [
      "สร้างจิตสำนึกรักษ์สิ่งแวดล้อมและจัดการเรียนรู้ตามแนวทางหลักปรัชญาของเศรษฐกิจพอเพียง",
      "ส่งเสริมการมีส่วนร่วมของสถานศึกษาในการสร้างจิตสำนึกและพฤติกรรมที่พึงประสงค์ในการอนุรักษ์ทรัพยากรธรรมชาติและสิ่งแวดล้อม การใช้ทรัพยากรอย่างคุ้มค่า และการจัดการขยะอย่างเหมาะสม",
      "ส่งเสริมการบูรณาการเป้าหมายการพัฒนาที่ยั่งยืน (SDGs) ในการจัดการเรียนรู้ เพื่อให้ผู้เรียนมีความรู้ ความเข้าใจ และสามารถนำไปประยุกต์ใช้ในการดำรงชีวิตและมีส่วนร่วมในการพัฒนาที่ยั่งยืน",
      "พัฒนาระบบฐานข้อมูลสารสนเทศด้านการศึกษา เพื่อใช้ในการบริหารจัดการศึกษาได้อย่างมีประสิทธิภาพ",
    ],
  },
  {
    id: 6,
    title: "พัฒนาระบบบริหารจัดการศึกษาแบบบูรณาการเพื่อสนับสนุนการจัดการศึกษาที่มีคุณภาพ",
    goal: "จังหวัดมีระบบบริหารจัดการศึกษาแบบบูรณาการที่มีประสิทธิภาพ เชื่อมโยงการทำงานทุกระดับและทุกพื้นที่ ผ่านกลไกเครือข่ายทางการศึกษา โดยใช้ข้อมูล เทคโนโลยี และนวัตกรรมในการบริหารจัดการ",
    strategies: [
      "พัฒนาคุณภาพการบริหารจัดการตามหลักธรรมาภิบาล",
      "ส่งเสริมการนิเทศบูรณาการโดยใช้พื้นที่เป็นฐาน เพื่อพัฒนาคุณภาพการศึกษา",
      "บูรณาการความร่วมมือของภาคีเครือข่ายเพื่อสนับสนุนการจัดการศึกษาตามบริบทของพื้นที่",
      "พัฒนาระบบการบริหารจัดการที่ส่งเสริมการจัดการศึกษาที่มีความทันสมัย และพร้อมที่จะปรับตัวให้ทันต่อการเปลี่ยนแปลงของโลก",
    ],
  },
];

const AGENDA_DATA = [
  { no: "1", title: "ระเบียบวาระที่ 1 เรื่องประธานแจ้งที่ประชุมทราบ", items: [] },
  { no: "2", title: "ระเบียบวาระที่ 2 เรื่องรับรองรายงานการประชุมคณะอนุกรรมการบริหารราชการเชิงยุทธศาสตร์", items: [] },
  {
    no: "3",
    title: "ระเบียบวาระที่ 3 เรื่องเสนอให้ที่ประชุมทราบ",
    items: [
      { code: "3.1", text: "แผนพัฒนาการศึกษาจังหวัดพระนครศรีอยุธยา พ.ศ. 2566–2570", sub: ["3.1.1 ผลการดำเนินงานตามแผนพัฒนาการศึกษาจังหวัดพระนครศรีอยุธยา ประจำปีงบประมาณ พ.ศ. 2569"] },
      { code: "3.2", text: "แผนปฏิบัติราชการประจำปี ของสำนักงานศึกษาธิการจังหวัดพระนครศรีอยุธยา", sub: ["3.2.1 ผลการดำเนินงานตามแผนปฏิบัติราชการ ประจำปีงบประมาณ พ.ศ. 2569 ของสำนักงานศึกษาธิการจังหวัดพระนครศรีอยุธยา", "3.2.2 แผนปฏิบัติราชการประจำปีงบประมาณ พ.ศ. 2570 ของสำนักงานศึกษาธิการจังหวัดพระนครศรีอยุธยา"] },
      { code: "3.3", text: "รายงานข้อมูลสารสนเทศด้านการศึกษา ประจำปีการศึกษา 2569", sub: [] },
      { code: "3.4", text: "ประกาศสำนักงานศึกษาธิการจังหวัดพระนครศรีอยุธยา เรื่อง รับสมัครบุคคลเข้ารับการสรรหาเป็นกรรมการผู้ทรงคุณวุฒิในคณะกรรมการบริหารข้อมูลสารสนเทศด้านการศึกษาจังหวัดพระนครศรีอยุธยา", sub: [] },
    ],
  },
  {
    no: "4",
    title: "ระเบียบวาระที่ 4 เรื่องเสนอเพื่อพิจารณา",
    items: [
      { code: "4.1", text: "ขอความเห็นชอบ (ร่าง) แผนปฏิบัติการประจำปีงบประมาณ พ.ศ. 2570 ของสำนักงานเขตพื้นที่การศึกษาประถมศึกษาพระนครศรีอยุธยา เขต 1, เขต 2 และสำนักงานเขตพื้นที่การศึกษามัธยมศึกษาพระนครศรีอยุธยา", sub: [] },
      { code: "4.2", text: "ขอความเห็นชอบแผนพัฒนาการศึกษาจังหวัดพระนครศรีอยุธยา พ.ศ. 2566–2570 (ฉบับทบทวน ปีงบประมาณ พ.ศ. 2569)", sub: [] },
    ],
  },
  { no: "5", title: "ระเบียบวาระที่ 5 เรื่องอื่น ๆ", items: [] },
];

const DOCUMENTS_DATA = [
  {
    id: "doc-01",
    title: "คำสั่งคณะกรรมการศึกษาธิการจังหวัดพระนครศรีอยุธยา ที่ 1/2569 เรื่อง แต่งตั้งคณะอนุกรรมการบริหารราชการเชิงยุทธศาสตร์",
    category: "คำสั่งและกฎหมาย",
    date: "27 มีนาคม 2569",
    fileType: "PDF",
    pages: "2 หน้า",
    size: "474 KB",
    href: "documents/order-1-2569.pdf",
    keywords: ["คำสั่ง 1/2569", "แต่งตั้ง", "อำนาจหน้าที่", "นายชวนินทร์ วงศ์สถิตจิรกาล", "11 ท่าน"],
    summary: "คำสั่งแต่งตั้งคณะอนุกรรมการบริหารราชการเชิงยุทธศาสตร์ จำนวน 11 ท่าน โดยมีนายบูรพาทิศ พลอยสุวรรณ์ เป็นประธานอนุกรรมการ พร้อมกำหนดอำนาจหน้าที่ 8 ด้าน อาศัยอำนาจตามข้อ 8 (4) ของคำสั่งหัวหน้าคณะรักษาความสงบแห่งชาติ ที่ 19/2560 ประกอบกับมติ กศจ. ครั้งที่ 1/2569 เมื่อวันที่ 17 มีนาคม 2569 สั่ง ณ วันที่ 27 มีนาคม พ.ศ. 2569 ลงนามโดยนายชวนินทร์ วงศ์สถิตจิรกาล ผู้ว่าราชการจังหวัดพระนครศรีอยุธยา",
  },
  {
    id: "doc-02",
    title: "สาระสำคัญของแผนพัฒนาการศึกษา พ.ศ. 2566–2570 (ฉบับทบทวนปีงบประมาณ พ.ศ. 2569) จังหวัดพระนครศรีอยุธยา",
    category: "แผนพัฒนาการศึกษา",
    date: "ฉบับทบทวน พ.ศ. 2569",
    fileType: "PDF",
    pages: "5 หน้า",
    size: "145 KB",
    href: "documents/education-plan-review-2569.pdf",
    keywords: ["แผนพัฒนาการศึกษา", "2566-2570", "วิสัยทัศน์", "6 ประเด็นยุทธศาสตร์", "SDGs", "Credit Bank", "AI"],
    summary: "เอกสารส่วนที่ 4 แสดงความเชื่อมโยงกับแผนระดับชาติ วิสัยทัศน์ พันธกิจ 6 ข้อ เป้าประสงค์ 6 ข้อ และ 6 ประเด็นยุทธศาสตร์พร้อมกลยุทธ์ย่อย",
  },
  {
    id: "doc-03",
    title: "ระเบียบวาระการประชุมคณะอนุกรรมการบริหารราชการเชิงยุทธศาสตร์ ครั้งที่ 1/2569",
    category: "วาระและรายงานการประชุม",
    date: "24 ธันวาคม 2569",
    fileType: "PDF",
    pages: "1 หน้า",
    size: "36 KB",
    href: "documents/agenda-1-2569.pdf",
    keywords: ["วาระการประชุม", "ครั้งที่ 1/2569", "24 ธันวาคม 2569", "ศาลากลาง", "อาคาร 3 ชั้น 6"],
    summary: "กำหนดการประชุมวันที่ 24 ธันวาคม 2569 เวลา 09.00 น. ณ สำนักงานศึกษาธิการจังหวัดพระนครศรีอยุธยา ศาลากลางจังหวัดพระนครศรีอยุธยา อาคาร 3 ชั้น 6 ครอบคลุม 5 ระเบียบวาระหลัก",
  },
];

const RELATED_SITES = [
  {
    href: "https://azd.thamdee.com/",
    host: "azd.thamdee.com",
    title: "อยุธยา Zero Dropout",
    text: "ศูนย์ข้อมูลเด็กและเยาวชนนอกระบบการศึกษา การติดตามช่วยเหลือรายกรณี และโอกาสกลับสู่การเรียนรู้ใน 16 อำเภอ",
  },
  {
    href: "https://sdg.thamdee.com/",
    host: "sdg.thamdee.com",
    title: "อยุธยาเรียนรู้ SDG 4",
    text: "ภาพรวมการศึกษาจังหวัด ความต่อเนื่องของผู้เรียน ตัวชี้วัด และเครื่องมือตามบทบาทของครู ครอบครัว และสถานศึกษา",
  },
  {
    href: "https://ayeduplan1.thamdee.com/",
    host: "ayeduplan1.thamdee.com",
    title: "เรียนรู้การวางยุทธศาสตร์การศึกษา",
    text: "ชุดเรียนรู้แผนพัฒนาการศึกษา 2566–2570 และร่างยุทธศาสตร์ระยะถัดไป พร้อมเอกสาร ใบงาน และคลังความรู้",
  },
  {
    href: "https://ayeduplan2.thamdee.com/",
    host: "ayeduplan2.thamdee.com",
    title: "ยุทธศาสตร์การพัฒนาการศึกษาอยุธยา",
    text: "วิธีจัดทำแผน ข้อมูลจังหวัด เส้นทางไล่โครงการกลับไปหาผู้เรียน และเอกสารให้ดาวน์โหลดเพื่อตรวจสอบต่อได้",
  },
];

const PROMPT_TOPICS = [
  {
    id: "km-01",
    title: "ธนาคารหน่วยกิตกับการเรียนรู้ตลอดชีวิต",
    category: "ประเด็นชวนพิจารณา",
    author: "เชื่อมโยงยุทธศาสตร์ที่ 2 กลยุทธ์ที่ 5",
    content: "จะส่งเสริมระบบธนาคารหน่วยกิตให้เทียบโอนความรู้ ทักษะ และประสบการณ์มาเป็นหน่วยกิตการศึกษาได้อย่างไร เพื่อเปิดโอกาสให้ผู้เรียนและประชากรทุกช่วงวัยสะสมการเรียนรู้ได้ต่อเนื่อง",
  },
  {
    id: "km-02",
    title: "การใช้ปัญญาประดิษฐ์สนับสนุนการสอนของครู",
    category: "ประเด็นชวนพิจารณา",
    author: "เชื่อมโยงยุทธศาสตร์ที่ 3 กลยุทธ์ที่ 5",
    content: "สถานศึกษาในจังหวัดจะนำ AI มาช่วยออกแบบการเรียนรู้ ลดภาระงานครู และยกระดับสมรรถนะผู้เรียนได้อย่างไร โดยยังรักษาคุณภาพและความปลอดภัยของข้อมูล",
  },
  {
    id: "km-03",
    title: "Learn to Earn กับทักษะอาชีพระหว่างเรียน",
    category: "ประเด็นชวนพิจารณา",
    author: "เชื่อมโยงยุทธศาสตร์ที่ 2 กลยุทธ์ที่ 4",
    content: "จะเชื่อมสถานศึกษา ภาครัฐ ภาคเอกชน และสถานประกอบการ เพื่อให้ผู้เรียนมีทักษะอาชีพและรายได้ระหว่างเรียนได้อย่างไร",
  },
  {
    id: "km-04",
    title: "อัตลักษณ์อยุธยากับการเรียนรู้เชิงสร้างสรรค์",
    category: "ประเด็นชวนพิจารณา",
    author: "เชื่อมโยงยุทธศาสตร์ที่ 1 กลยุทธ์ที่ 3–4",
    content: "จะเปิดพื้นที่ให้ผู้เรียนสร้างสรรค์ผลงานจากประวัติศาสตร์ ศิลปวัฒนธรรม และภูมิปัญญาท้องถิ่น เพื่อเสริมความภาคภูมิใจในความเป็นอยุธยาได้อย่างไร",
  },
];

const FAQS_DATA = [
  {
    question: "คณะอนุกรรมการบริหารราชการเชิงยุทธศาสตร์มีขอบเขตอำนาจหน้าที่ตามคำสั่งใด?",
    answer: "ปฏิบัติหน้าที่ตามคำสั่งคณะกรรมการศึกษาธิการจังหวัดพระนครศรีอยุธยา ที่ 1/2569 สั่ง ณ วันที่ 27 มีนาคม พ.ศ. 2569 อาศัยอำนาจตามข้อ 8 (4) ของคำสั่งหัวหน้าคณะรักษาความสงบแห่งชาติ ที่ 19/2560 โดยมีอำนาจหน้าที่รวม 8 ด้าน ครอบคลุมการกลั่นกรองยุทธศาสตร์ แผนพัฒนาการศึกษา แผนปฏิบัติการประจำปี การติดตามประเมินผล ระบบข้อมูลสารสนเทศ ตัวชี้วัดร่วม และการติดตามการใช้จ่ายงบประมาณ",
  },
  {
    question: "ดาวน์โหลดเอกสารต้นฉบับได้ที่ไหน?",
    answer: "เปิดหรือดาวน์โหลดได้จากส่วนคลังเอกสารของเว็บไซต์นี้ ทั้งคำสั่งแต่งตั้ง สาระสำคัญแผนพัฒนาการศึกษา และระเบียบวาระการประชุมครั้งที่ 1/2569",
  },
  {
    question: "การประชุมคณะอนุกรรมการฯ ครั้งที่ 1/2569 จัดขึ้นเมื่อใดและที่สถานที่ใด?",
    answer: "กำหนดประชุมวันที่ 24 ธันวาคม 2569 เวลา 09.00 น. ณ สำนักงานศึกษาธิการจังหวัดพระนครศรีอยุธยา ศาลากลางจังหวัดพระนครศรีอยุธยา อาคาร 3 ชั้น 6 โดยมีระเบียบวาระ 5 วาระหลัก",
  },
  {
    question: "เว็บไซต์ที่เกี่ยวข้องกับแผนการศึกษาของจังหวัดมีที่ใดบ้าง?",
    answer: "มี 4 เว็บไซต์ ได้แก่ azd.thamdee.com, sdg.thamdee.com, ayeduplan1.thamdee.com และ ayeduplan2.thamdee.com ซึ่งรวมไว้ในส่วนเว็บไซต์ที่เกี่ยวข้องของหน้านี้",
  },
];

const STORAGE_KEY = "aysc_personal_notes_v1";
const MEETING_AT = new Date("2026-12-24T09:00:00+07:00");
let currentDocCategory = "ทั้งหมด";
let currentDocSearch = "";

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str == null ? "" : String(str);
  return div.innerHTML;
}

function refreshIcons() {
  if (window.lucide) lucide.createIcons();
}

function getNotes() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

function saveNotes(notes) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
  } catch (e) {}
}

function showToast(message) {
  const container = document.getElementById("toast-container");
  const toast = document.createElement("div");
  toast.className = "pointer-events-auto flex items-center gap-2.5 px-4 py-3 rounded-xl border border-gold/40 bg-navy text-white shadow-lg text-sm font-medium animate-fade-up max-w-sm";
  toast.innerHTML = `<i data-lucide="check-circle-2" class="w-4 h-4 text-gold-light shrink-0"></i><span>${escapeHtml(message)}</span>`;
  container.appendChild(toast);
  refreshIcons();
  setTimeout(() => toast.remove(), 3200);
}

const modalOverlay = document.getElementById("modal-overlay");
const modalPanel = document.getElementById("modal-panel");
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightbox-image");
const lightboxCaption = document.getElementById("lightbox-caption");
let lastFocus = null;

function openModal({ badge, title, bodyHtml, footerHtml }) {
  lastFocus = document.activeElement;
  document.getElementById("modal-badge").textContent = badge;
  document.getElementById("modal-title").textContent = title;
  document.getElementById("modal-body").innerHTML = bodyHtml;
  document.getElementById("modal-footer").innerHTML = footerHtml || `<button type="button" data-close-modal class="px-4 py-2 rounded-xl bg-navy text-white text-sm font-medium hover:bg-navy-light">ปิดหน้าต่าง</button>`;
  modalOverlay.classList.remove("hidden");
  modalOverlay.classList.add("flex");
  document.body.style.overflow = "hidden";
  document.getElementById("modal-close").focus();
  refreshIcons();
}

function closeModal() {
  modalOverlay.classList.add("hidden");
  modalOverlay.classList.remove("flex");
  document.body.style.overflow = "";
  if (lastFocus && lastFocus.focus) lastFocus.focus();
}

function openLightbox({ src, alt, caption }) {
  lastFocus = document.activeElement;
  lightboxImage.src = src;
  lightboxImage.alt = alt || "";
  lightboxCaption.textContent = caption || alt || "";
  lightbox.classList.remove("hidden");
  lightbox.classList.add("flex");
  document.body.style.overflow = "hidden";
  document.getElementById("lightbox-close").focus();
  refreshIcons();
}

function closeLightbox() {
  lightbox.classList.add("hidden");
  lightbox.classList.remove("flex");
  lightboxImage.src = "";
  document.body.style.overflow = "";
  if (lastFocus && lastFocus.focus) lastFocus.focus();
}

function renderCountdown() {
  const box = document.getElementById("meeting-countdown");
  if (!box) return;
  const now = new Date();
  const diff = MEETING_AT.getTime() - now.getTime();
  if (diff <= 0) {
    box.innerHTML = `<p class="text-sm text-gold-light">การประชุมครั้งที่ 1/2569 เริ่มแล้วหรือผ่านไปแล้ว สามารถเปิดวาระและเอกสารประกอบได้ด้านล่าง</p>`;
    return;
  }
  const totalMinutes = Math.floor(diff / 60000);
  const days = Math.floor(totalMinutes / (60 * 24));
  const hours = Math.floor((totalMinutes % (60 * 24)) / 60);
  const minutes = totalMinutes % 60;
  box.innerHTML = `
    <p class="text-xs uppercase tracking-wider text-gold-light mb-2">นับถอยหลังสู่การประชุม</p>
    <div class="grid grid-cols-3 gap-2 max-w-sm">
      <div class="rounded-xl bg-white/10 px-3 py-2 text-center"><div class="font-heading text-2xl font-bold">${days}</div><div class="text-[11px] text-slate-200">วัน</div></div>
      <div class="rounded-xl bg-white/10 px-3 py-2 text-center"><div class="font-heading text-2xl font-bold">${hours}</div><div class="text-[11px] text-slate-200">ชั่วโมง</div></div>
      <div class="rounded-xl bg-white/10 px-3 py-2 text-center"><div class="font-heading text-2xl font-bold">${minutes}</div><div class="text-[11px] text-slate-200">นาที</div></div>
    </div>
  `;
}

function renderMandates() {
  document.getElementById("mandate-grid").innerHTML = MANDATES_DATA.map((m) => `
    <article class="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-soft">
      <div class="flex items-center justify-between mb-4">
        <div class="w-10 h-10 rounded-xl bg-navy text-gold-light flex items-center justify-center">
          <i data-lucide="${m.icon}" class="w-5 h-5"></i>
        </div>
        <span class="px-2.5 py-0.5 rounded-full bg-gold/15 text-navy font-heading text-xs font-semibold">ข้อ ${m.no}</span>
      </div>
      <p class="text-sm text-slate-700 leading-relaxed">${escapeHtml(m.text)}</p>
    </article>
  `).join("");
}

function renderCommittee() {
  const chair = COMMITTEE_MEMBERS.find((c) => c.group === "chair");
  const members = COMMITTEE_MEMBERS.filter((c) => c.group === "member");
  const secretariat = COMMITTEE_MEMBERS.filter((c) => c.group === "secretariat");

  document.getElementById("chair-card").innerHTML = `
    <div class="bg-navy ayutthaya-pattern text-white rounded-2xl p-6 sm:p-8 shadow-elevated border border-gold/40 flex flex-col sm:flex-row sm:items-center gap-5">
      <div class="w-16 h-16 rounded-2xl bg-gold/20 border border-gold/50 text-gold-light flex items-center justify-center shrink-0">
        <i data-lucide="crown" class="w-8 h-8"></i>
      </div>
      <div class="space-y-1">
        <div class="inline-flex items-center gap-2 px-3 py-0.5 rounded-full bg-gold text-navy-dark text-xs font-heading font-semibold">${chair.no} · ${chair.role}</div>
        <h3 class="font-heading text-xl sm:text-2xl font-bold">${escapeHtml(chair.name)}</h3>
        <p class="text-sm text-slate-200">${escapeHtml(chair.title)}</p>
      </div>
    </div>
  `;

  const cardTpl = (m, accent) => `
    <article class="bg-[#F8FAFC] rounded-2xl p-5 border border-slate-200/80 shadow-soft flex items-start gap-3.5">
      <div class="w-9 h-9 rounded-xl ${accent} flex items-center justify-center font-heading text-xs font-bold shrink-0 mt-0.5">${m.no}</div>
      <div class="min-w-0">
        <div class="font-heading font-semibold text-navy text-sm sm:text-base leading-snug">${escapeHtml(m.name)}</div>
        <div class="text-xs text-slate-500 mt-1">${escapeHtml(m.title)}</div>
        <span class="inline-block mt-2 px-2.5 py-0.5 rounded-full bg-navy/5 text-navy text-[11px] font-medium">${escapeHtml(m.role)}</span>
      </div>
    </article>
  `;

  document.getElementById("members-grid").innerHTML = members.map((m) => cardTpl(m, "bg-gold/15 text-navy border border-gold/30")).join("");
  document.getElementById("secretariat-grid").innerHTML = secretariat.map((m) => cardTpl(m, "bg-navy text-gold-light")).join("");
}

function renderStrategySection() {
  document.getElementById("missions-grid").innerHTML = MISSIONS_DATA.map((text, i) => `
    <article class="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-soft flex items-start gap-3.5">
      <span class="w-8 h-8 rounded-lg bg-gold/15 text-navy font-heading font-bold text-sm flex items-center justify-center shrink-0">${i + 1}</span>
      <p class="text-sm text-slate-700 leading-relaxed">${escapeHtml(text)}</p>
    </article>
  `).join("");

  document.getElementById("goals-grid").innerHTML = GOALS_DATA.map((text, i) => `
    <article class="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-soft flex items-start gap-3.5">
      <span class="w-8 h-8 rounded-lg bg-navy text-gold-light font-heading font-bold text-sm flex items-center justify-center shrink-0">${i + 1}</span>
      <p class="text-sm text-slate-700 leading-relaxed">${escapeHtml(text)}</p>
    </article>
  `).join("");

  document.getElementById("strategic-issues-accordion").innerHTML = STRATEGIC_ISSUES.map((issue, idx) => `
    <div class="accordion-item bg-white rounded-2xl border border-slate-200/80 shadow-soft overflow-hidden" data-open="${idx === 0 ? "true" : "false"}">
      <button type="button" class="accordion-trigger w-full px-5 sm:px-6 py-4 text-left flex items-center justify-between gap-4 hover:bg-slate-50" aria-expanded="${idx === 0 ? "true" : "false"}">
        <div class="flex items-start sm:items-center gap-3.5">
          <span class="px-2.5 py-1 rounded-lg bg-navy text-gold-light font-heading font-semibold text-xs shrink-0">ยุทธศาสตร์ที่ ${issue.id}</span>
          <span class="font-heading font-semibold text-navy text-sm sm:text-base leading-snug">${escapeHtml(issue.title)}</span>
        </div>
        <i data-lucide="chevron-down" class="accordion-icon w-5 h-5 text-gold-ink transition-transform duration-300 shrink-0"></i>
      </button>
      <div class="accordion-content">
        <div class="accordion-inner">
          <div class="px-5 sm:px-6 pb-6 pt-3 border-t border-slate-100 space-y-4">
            <div class="bg-gold-soft/70 border border-gold/30 rounded-xl p-4">
              <div class="text-xs font-heading font-semibold text-gold-ink mb-1">เป้าประสงค์</div>
              <p class="text-sm text-slate-800 leading-relaxed">${escapeHtml(issue.goal)}</p>
            </div>
            <div>
              <div class="text-xs font-heading font-semibold text-navy mb-2.5">กลยุทธ์ (${issue.strategies.length} ข้อ)</div>
              <ul class="space-y-2.5">
                ${issue.strategies.map((s, si) => `
                  <li class="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed">
                    <span class="w-5 h-5 rounded-full bg-navy/10 text-navy font-heading font-semibold text-xs flex items-center justify-center shrink-0 mt-0.5">${si + 1}</span>
                    <span>${escapeHtml(s)}</span>
                  </li>
                `).join("")}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  `).join("");
}

function setActiveTab(target) {
  document.querySelectorAll(".strategy-tab-btn").forEach((btn) => {
    const active = btn.dataset.tab === target;
    btn.setAttribute("aria-selected", active ? "true" : "false");
    btn.classList.toggle("bg-navy", active);
    btn.classList.toggle("text-white", active);
    btn.classList.toggle("bg-white", !active);
    btn.classList.toggle("text-slate-600", !active);
    btn.classList.toggle("border", !active);
    btn.classList.toggle("border-slate-200", !active);
  });
  document.querySelectorAll(".strategy-tab-panel").forEach((panel) => {
    panel.classList.toggle("hidden", panel.id !== "tab-" + target);
  });
}

function renderAgenda() {
  document.getElementById("agenda-list").innerHTML = AGENDA_DATA.map((ag) => `
    <article class="relative md:pl-16">
      <div class="hidden md:flex absolute left-0 top-1 w-14 h-14 rounded-2xl bg-navy text-gold-light font-heading font-bold text-lg items-center justify-center border-4 border-white">${ag.no}</div>
      <div class="bg-[#F8FAFC] rounded-2xl p-5 sm:p-6 border border-slate-200/80 shadow-soft">
        <h3 class="font-heading font-semibold text-navy text-base sm:text-lg ${ag.items.length ? "mb-3.5 pb-3 border-b border-slate-200/70" : ""}">${escapeHtml(ag.title)}</h3>
        ${ag.items.length ? `
          <ul class="space-y-3">
            ${ag.items.map((item) => `
              <li class="text-sm text-slate-700 leading-relaxed">
                <div class="flex items-start gap-2.5">
                  <span class="px-2 py-0.5 rounded-md bg-gold/15 text-navy font-heading font-semibold text-xs shrink-0 mt-0.5">${escapeHtml(item.code)}</span>
                  <span class="font-medium text-slate-800">${escapeHtml(item.text)}</span>
                </div>
                ${item.sub.length ? `<ul class="mt-2 ml-10 space-y-1.5 text-sm text-slate-600 border-l-2 border-slate-200 pl-3.5">${item.sub.map((s) => `<li>${escapeHtml(s)}</li>`).join("")}</ul>` : ""}
              </li>
            `).join("")}
          </ul>
        ` : ""}
      </div>
    </article>
  `).join("");
}

function renderDocuments() {
  const grid = document.getElementById("doc-grid");
  const emptyState = document.getElementById("doc-empty");
  const countEl = document.getElementById("doc-count");
  const query = currentDocSearch.trim().toLowerCase();
  const filtered = DOCUMENTS_DATA.filter((doc) => {
    const matchCategory = currentDocCategory === "ทั้งหมด" || doc.category === currentDocCategory;
    const matchSearch = !query ||
      doc.title.toLowerCase().includes(query) ||
      doc.summary.toLowerCase().includes(query) ||
      doc.category.toLowerCase().includes(query) ||
      doc.keywords.some((k) => k.toLowerCase().includes(query));
    return matchCategory && matchSearch;
  });

  countEl.textContent = String(filtered.length);
  if (!filtered.length) {
    grid.innerHTML = "";
    emptyState.classList.remove("hidden");
    return;
  }

  emptyState.classList.add("hidden");
  grid.innerHTML = filtered.map((doc) => `
    <article class="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-soft flex flex-col justify-between">
      <div>
        <div class="flex items-center justify-between gap-2 mb-3">
          <span class="px-2.5 py-1 rounded-full bg-navy/5 text-navy text-[11px] font-medium">${escapeHtml(doc.category)}</span>
          <span class="px-2 py-0.5 rounded-md border bg-red-50 text-red-700 border-red-200 text-[11px] font-semibold">${escapeHtml(doc.fileType)} · ${escapeHtml(doc.pages)}</span>
        </div>
        <h3 class="font-heading font-semibold text-navy text-base leading-snug mb-2">${escapeHtml(doc.title)}</h3>
        <p class="text-sm text-slate-600 leading-relaxed mb-4">${escapeHtml(doc.summary)}</p>
      </div>
      <div class="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
        <div class="text-xs text-slate-500">${escapeHtml(doc.date)} · ${escapeHtml(doc.size)}</div>
        <div class="flex items-center gap-2">
          <button type="button" data-open-doc="${doc.id}" class="inline-flex items-center gap-1.5 text-sm font-medium text-navy hover:text-gold-ink">ดูสรุป</button>
          <a href="${doc.href}" target="_blank" rel="noopener" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-navy text-white text-xs font-medium hover:bg-navy-light">เปิด PDF</a>
          <a href="${doc.href}" download class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 text-navy text-xs font-medium hover:bg-slate-50">ดาวน์โหลด</a>
        </div>
      </div>
    </article>
  `).join("");
}

function openDocModal(docId) {
  const doc = DOCUMENTS_DATA.find((d) => d.id === docId);
  if (!doc) return;
  openModal({
    badge: doc.category,
    title: doc.title,
    bodyHtml: `
      <div class="grid grid-cols-2 gap-3 p-4 rounded-xl bg-[#F8FAFC] border border-slate-200 text-sm">
        <div><div class="text-slate-500 text-xs">วันที่ / ฉบับ</div><div class="font-medium text-navy mt-0.5">${escapeHtml(doc.date)}</div></div>
        <div><div class="text-slate-500 text-xs">ไฟล์</div><div class="font-medium text-navy mt-0.5">${escapeHtml(doc.fileType)} (${escapeHtml(doc.pages)} · ${escapeHtml(doc.size)})</div></div>
      </div>
      <p class="text-sm text-slate-700 leading-relaxed">${escapeHtml(doc.summary)}</p>
      <iframe title="ตัวอย่างเอกสาร ${escapeHtml(doc.title)}" src="${doc.href}" class="w-full h-72 rounded-xl border border-slate-200 bg-slate-50"></iframe>
    `,
    footerHtml: `
      <a href="${doc.href}" download class="px-4 py-2 rounded-xl border border-slate-300 text-navy text-sm font-medium">ดาวน์โหลด</a>
      <a href="${doc.href}" target="_blank" rel="noopener" class="px-4 py-2 rounded-xl bg-navy text-white text-sm font-medium">เปิดไฟล์เต็ม</a>
    `,
  });
}

function renderRelatedSites() {
  document.getElementById("related-grid").innerHTML = RELATED_SITES.map((site) => `
    <a href="${site.href}" target="_blank" rel="noopener noreferrer" class="group bg-white rounded-2xl p-5 border border-slate-200/80 shadow-soft hover:border-gold/50 hover:shadow-elevated transition-all flex flex-col justify-between min-h-[190px]">
      <div>
        <div class="text-xs font-semibold text-gold-ink mb-2">${escapeHtml(site.host)}</div>
        <h3 class="font-heading font-semibold text-navy text-lg leading-snug mb-2 group-hover:text-navy-light">${escapeHtml(site.title)}</h3>
        <p class="text-sm text-slate-600 leading-relaxed">${escapeHtml(site.text)}</p>
      </div>
      <div class="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-navy">เปิดเว็บไซต์ <i data-lucide="arrow-up-right" class="w-4 h-4"></i></div>
    </a>
  `).join("");
}

function renderTopics() {
  const notes = getNotes();
  document.getElementById("clear-notes").classList.toggle("hidden", notes.length === 0);
  const cards = [
    ...notes.map((note) => ({ ...note, isNote: true })),
    ...PROMPT_TOPICS,
  ];
  document.getElementById("km-grid").innerHTML = cards.map((post) => `
    <article class="bg-[#F8FAFC] rounded-2xl p-5 border border-slate-200/80 shadow-soft flex flex-col justify-between">
      <div>
        <div class="flex items-center justify-between gap-2 mb-3">
          <span class="px-2.5 py-0.5 rounded-full text-[11px] font-medium ${post.isNote ? "bg-gold/20 text-navy" : "bg-navy/5 text-navy"}">${post.isNote ? "บันทึกส่วนตัว" : escapeHtml(post.category)}</span>
        </div>
        <h4 class="font-heading font-semibold text-navy text-base leading-snug mb-2">${escapeHtml(post.title)}</h4>
        <p class="text-sm text-slate-600 leading-relaxed">${escapeHtml(post.content)}</p>
      </div>
      <div class="pt-3 mt-4 border-t border-slate-200/70 text-xs text-slate-500">${escapeHtml(post.author || "บันทึกในเครื่องนี้")}</div>
    </article>
  `).join("");
}

function renderFaqs() {
  document.getElementById("faq-list").innerHTML = FAQS_DATA.map((faq, idx) => `
    <div class="accordion-item bg-white rounded-2xl border border-slate-200/80 shadow-soft overflow-hidden" data-open="${idx === 0 ? "true" : "false"}">
      <button type="button" class="accordion-trigger w-full px-6 py-4 text-left flex items-center justify-between gap-4 hover:bg-slate-50" aria-expanded="${idx === 0 ? "true" : "false"}">
        <span class="font-heading font-semibold text-navy text-sm sm:text-base">${escapeHtml(faq.question)}</span>
        <i data-lucide="chevron-down" class="accordion-icon w-5 h-5 text-gold-ink transition-transform duration-300 shrink-0"></i>
      </button>
      <div class="accordion-content">
        <div class="accordion-inner">
          <div class="px-6 pb-5 pt-1 text-sm text-slate-600 leading-relaxed border-t border-slate-100">${escapeHtml(faq.answer)}</div>
        </div>
      </div>
    </div>
  `).join("");
}

function bindEvents() {
  document.getElementById("modal-close").addEventListener("click", closeModal);
  modalOverlay.addEventListener("click", (e) => { if (e.target === modalOverlay) closeModal(); });
  document.getElementById("lightbox-close").addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (e) => { if (e.target === lightbox) closeLightbox(); });
  document.querySelectorAll("[data-lightbox-src]").forEach((btn) => {
    btn.addEventListener("click", () => {
      openLightbox({
        src: btn.dataset.lightboxSrc,
        alt: btn.dataset.lightboxAlt,
        caption: btn.dataset.lightboxCaption,
      });
    });
  });
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (!lightbox.classList.contains("hidden")) closeLightbox();
    else if (!modalOverlay.classList.contains("hidden")) closeModal();
  });
  document.getElementById("modal-footer").addEventListener("click", (e) => {
    if (e.target.closest("[data-close-modal]")) closeModal();
  });

  document.querySelectorAll(".strategy-tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => setActiveTab(btn.dataset.tab));
  });

  document.getElementById("doc-search").addEventListener("input", (e) => {
    currentDocSearch = e.target.value;
    renderDocuments();
  });

  document.querySelectorAll(".doc-filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentDocCategory = btn.dataset.category;
      document.querySelectorAll(".doc-filter-btn").forEach((b) => {
        const active = b === btn;
        b.classList.toggle("bg-navy", active);
        b.classList.toggle("text-white", active);
        b.classList.toggle("bg-white", !active);
        b.classList.toggle("text-slate-600", !active);
        b.classList.toggle("border", !active);
        b.classList.toggle("border-slate-200", !active);
      });
      renderDocuments();
    });
  });

  document.getElementById("reset-doc-filter").addEventListener("click", () => {
    currentDocSearch = "";
    currentDocCategory = "ทั้งหมด";
    document.getElementById("doc-search").value = "";
    document.querySelector('.doc-filter-btn[data-category="ทั้งหมด"]').click();
  });

  document.getElementById("doc-grid").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-open-doc]");
    if (btn) openDocModal(btn.dataset.openDoc);
  });

  document.getElementById("note-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const title = document.getElementById("note-title").value.trim();
    const content = document.getElementById("note-content").value.trim();
    if (!title || !content) return;
    const notes = getNotes();
    notes.unshift({ id: "note-" + Date.now(), title, content, author: "บันทึกในเครื่องนี้", isNote: true });
    saveNotes(notes);
    e.target.reset();
    renderTopics();
    showToast("บันทึกไว้ในเครื่องนี้แล้ว");
  });

  document.getElementById("clear-notes").addEventListener("click", () => {
    saveNotes([]);
    renderTopics();
    showToast("ล้างบันทึกส่วนตัวแล้ว");
  });

  document.addEventListener("click", (e) => {
    const trigger = e.target.closest(".accordion-trigger");
    if (!trigger) return;
    const item = trigger.closest(".accordion-item");
    const open = item.getAttribute("data-open") === "true";
    item.setAttribute("data-open", open ? "false" : "true");
    trigger.setAttribute("aria-expanded", open ? "false" : "true");
  });

  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");
  mobileMenuBtn.addEventListener("click", () => {
    const hidden = mobileMenu.classList.toggle("hidden");
    mobileMenuBtn.setAttribute("aria-expanded", hidden ? "false" : "true");
  });
  document.querySelectorAll(".mobile-nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      mobileMenu.classList.add("hidden");
      mobileMenuBtn.setAttribute("aria-expanded", "false");
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  renderCountdown();
  renderMandates();
  renderCommittee();
  renderStrategySection();
  renderAgenda();
  renderDocuments();
  renderRelatedSites();
  renderTopics();
  renderFaqs();
  bindEvents();
  refreshIcons();
  setInterval(renderCountdown, 30000);
});
