/* PULSE demo data: a small B2B distributor. Sample records only. */
const SEED = {
  customers:[
    {id:'c1',name:'Delta Office Group',nameAr:'مجموعة دلتا أوفيس',contact:'Hala Mansour',contactAr:'هالة منصور',email:'hala@deltaoffice.example',phone:'0100 111 2233',owner:'Yara',ownerAr:'يارا',status:'active',since:'2024-03-11'},
    {id:'c2',name:'Cairo Print House',nameAr:'مطبعة القاهرة',contact:'Omar Fathy',contactAr:'عمر فتحي',email:'omar@cairoprint.example',phone:'0111 222 3344',owner:'Yara',ownerAr:'يارا',status:'active',since:'2023-11-02'},
    {id:'c3',name:'Nile Hotels Supply',nameAr:'توريدات فنادق النيل',contact:'Dina Kamal',contactAr:'دينا كمال',email:'dina@nilehotels.example',phone:'0122 333 4455',owner:'Mostafa',ownerAr:'مصطفى',status:'active',since:'2025-01-20'},
    {id:'c4',name:'Zahra Clinics',nameAr:'عيادات زهرة',contact:'Dr. Sherif Adel',contactAr:'د. شريف عادل',email:'sherif@zahraclinics.example',phone:'0128 444 5566',owner:'Mostafa',ownerAr:'مصطفى',status:'active',since:'2024-08-14'},
    {id:'c5',name:'Modern Schools Co.',nameAr:'شركة المدارس الحديثة',contact:'Nour El Din',contactAr:'نور الدين',email:'nour@modernschools.example',phone:'0106 555 6677',owner:'Yara',ownerAr:'يارا',status:'prospect',since:'2026-11-18'},
    {id:'c6',name:'Red Sea Logistics',nameAr:'البحر الأحمر للشحن',contact:'Tarek Sami',contactAr:'طارق سامي',email:'tarek@redsealog.example',phone:'0109 666 7788',owner:'Hassan',ownerAr:'حسن',status:'prospect',since:'2026-12-01'},
    {id:'c7',name:'Aswan Pharma',nameAr:'أسوان فارما',contact:'Mona Youssef',contactAr:'منى يوسف',email:'mona@aswanpharma.example',phone:'0114 777 8899',owner:'Hassan',ownerAr:'حسن',status:'active',since:'2024-05-30'},
    {id:'c8',name:'Giza Furniture Works',nameAr:'الجيزة للأثاث',contact:'Amr Zaki',contactAr:'عمرو زكي',email:'amr@gizaworks.example',phone:'0115 888 9900',owner:'Mostafa',ownerAr:'مصطفى',status:'prospect',since:'2026-11-27'},
    {id:'c9',name:'Port Said Traders',nameAr:'تجار بورسعيد',contact:'Salma Nabil',contactAr:'سلمى نبيل',email:'salma@psctraders.example',phone:'0117 999 0011',owner:'Yara',ownerAr:'يارا',status:'active',since:'2025-06-09'},
    {id:'c10',name:'Alexandria Clinics Group',nameAr:'مجموعة عيادات الإسكندرية',contact:'Dr. Rania Fouad',contactAr:'د. رانيا فؤاد',email:'rania@alexclinics.example',phone:'0118 123 4567',owner:'Hassan',ownerAr:'حسن',status:'active',since:'2023-09-15'}
  ],
  deals:[
    {id:'d1',customerId:'c1',title:'Annual paper contract',titleAr:'عقد الورق السنوي',value:186000,stage:'proposal',owner:'Yara',ownerAr:'يارا',daysAgo:2,closeIn:12},
    {id:'d2',customerId:'c2',title:'Toner restock Q1',titleAr:'تجديد التونر — الربع الأول',value:74000,stage:'qualified',owner:'Yara',ownerAr:'يارا',daysAgo:5,closeIn:20},
    {id:'d3',customerId:'c3',title:'Housekeeping supplies renewal',titleAr:'تجديد مستلزمات النظافة',value:240000,stage:'won',owner:'Mostafa',ownerAr:'مصطفى',daysAgo:1,closeIn:0},
    {id:'d4',customerId:'c4',title:'Clinic consumables',titleAr:'مستهلكات العيادة',value:96000,stage:'qualified',owner:'Mostafa',ownerAr:'مصطفى',daysAgo:9,closeIn:18},
    {id:'d5',customerId:'c5',title:'First order: classrooms',titleAr:'أول أوردر: فصول',value:132000,stage:'new',owner:'Yara',ownerAr:'يارا',daysAgo:3,closeIn:30},
    {id:'d6',customerId:'c6',title:'Warehouse packaging',titleAr:'تغليف المخزن',value:310000,stage:'new',owner:'Hassan',ownerAr:'حسن',daysAgo:11,closeIn:45},
    {id:'d7',customerId:'c7',title:'Quarterly pharma packaging',titleAr:'تغليف الأدوية الربع سنوي',value:158000,stage:'proposal',owner:'Hassan',ownerAr:'حسن',daysAgo:14,closeIn:9},
    {id:'d8',customerId:'c8',title:'Workshop supplies',titleAr:'مستلزمات الورشة',value:62000,stage:'new',owner:'Mostafa',ownerAr:'مصطفى',daysAgo:16,closeIn:35},
    {id:'d9',customerId:'c9',title:'Paper + cleaning bundle',titleAr:'باقة ورق وتنظيف',value:88000,stage:'won',owner:'Yara',ownerAr:'يارا',daysAgo:6,closeIn:0},
    {id:'d10',customerId:'c10',title:'Clinics group contract',titleAr:'عقد مجموعة العيادات',value:420000,stage:'proposal',owner:'Hassan',ownerAr:'حسن',daysAgo:4,closeIn:7},
    {id:'d11',customerId:'c2',title:'Print house binders',titleAr:'بندرز المطبعة',value:39000,stage:'lost',owner:'Yara',ownerAr:'يارا',daysAgo:21,closeIn:0},
    {id:'d12',customerId:'c4',title:'Filing cabinets',titleAr:'دواليب ملفات',value:54000,stage:'qualified',owner:'Mostafa',ownerAr:'مصطفى',daysAgo:7,closeIn:25}
  ],
  tasks:[
    {id:'t1',title:'Send revised quote to Delta Office',titleAr:'ابعت العرض المعدّل لدلتا أوفيس',dueIn:0,owner:'Yara',ownerAr:'يارا',done:false,customerId:'c1'},
    {id:'t2',title:'Call Dr. Rania about contract terms',titleAr:'كلّم د. رانيا في شروط العقد',dueIn:0,owner:'Hassan',ownerAr:'حسن',done:false,customerId:'c10'},
    {id:'t3',title:'Chase Red Sea Logistics for the spec',titleAr:'تابع البحر الأحمر للشحن على المواصفات',dueIn:-2,owner:'Hassan',ownerAr:'حسن',done:false,customerId:'c6'},
    {id:'t4',title:'Book delivery slot for Nile Hotels',titleAr:'احجز ميعاد تسليم لفنادق النيل',dueIn:1,owner:'Mostafa',ownerAr:'مصطفى',done:false,customerId:'c3'},
    {id:'t5',title:'Prepare Q1 price list',titleAr:'جهّز قائمة أسعار الربع الأول',dueIn:4,owner:'Yara',ownerAr:'يارا',done:false,customerId:null},
    {id:'t6',title:'Confirm Zahra Clinics order quantities',titleAr:'أكّد كميات أوردر عيادات زهرة',dueIn:-1,owner:'Mostafa',ownerAr:'مصطفى',done:false,customerId:'c4'},
    {id:'t7',title:'Import old spreadsheet contacts',titleAr:'استورد جهات الاتصال من الشيت القديم',dueIn:2,owner:'Yara',ownerAr:'يارا',done:true,customerId:null},
    {id:'t8',title:'Follow up on Aswan Pharma proposal',titleAr:'تابع عرض أسوان فارما',dueIn:3,owner:'Hassan',ownerAr:'حسن',done:false,customerId:'c7'}
  ],
  won:[
    {m:'Jul',mAr:'يوليو',v:214000},{m:'Aug',mAr:'أغسطس',v:168000},{m:'Sep',mAr:'سبتمبر',v:296000},{m:'Oct',mAr:'أكتوبر',v:242000},{m:'Nov',mAr:'نوفمبر',v:318000},{m:'Dec',mAr:'ديسمبر',v:328000}
  ],
  activity:[
    {who:'Yara',what:'moved Delta Office Group to Proposal',whatAr:'نقلت دلتا أوفيس جروب لمرحلة العرض',when:'today 09:12',whenAr:'النهارده ٩:١٢'},
    {who:'Mostafa',what:'closed Nile Hotels Supply as Won (240,000 EGP)',whatAr:'قفلت توريدات فنادق النيل كمكسب (٢٤٠٬٠٠٠ ج.م)',when:'today 08:40',whenAr:'النهارده ٨:٤٠'},
    {who:'Hassan',what:'created Red Sea Logistics',whatAr:'أنشأ البحر الأحمر للشحن',when:'yesterday 16:05',whenAr:'إمبارح ٤:٠٥ م'},
    {who:'Yara',what:'completed "Import old spreadsheet contacts"',whatAr:'خلّصت "استورد جهات الاتصال من الشيت القديم"',when:'yesterday 11:22',whenAr:'إمبارح ١١:٢٢ ص'}
  ]
};
