/* PULSE demo data: a small B2B distributor. Sample records only. */
const SEED = {
  customers:[
    {id:'c1',name:'Delta Office Group',contact:'Hala Mansour',email:'hala@deltaoffice.example',phone:'0100 111 2233',owner:'Yara',status:'active',since:'2024-03-11'},
    {id:'c2',name:'Cairo Print House',contact:'Omar Fathy',email:'omar@cairoprint.example',phone:'0111 222 3344',owner:'Yara',status:'active',since:'2023-11-02'},
    {id:'c3',name:'Nile Hotels Supply',contact:'Dina Kamal',email:'dina@nilehotels.example',phone:'0122 333 4455',owner:'Mostafa',status:'active',since:'2025-01-20'},
    {id:'c4',name:'Zahra Clinics',contact:'Dr. Sherif Adel',email:'sherif@zahraclinics.example',phone:'0128 444 5566',owner:'Mostafa',status:'active',since:'2024-08-14'},
    {id:'c5',name:'Modern Schools Co.',contact:'Nour El Din',email:'nour@modernschools.example',phone:'0106 555 6677',owner:'Yara',status:'prospect',since:'2026-11-18'},
    {id:'c6',name:'Red Sea Logistics',contact:'Tarek Sami',email:'tarek@redsealog.example',phone:'0109 666 7788',owner:'Hassan',status:'prospect',since:'2026-12-01'},
    {id:'c7',name:'Aswan Pharma',contact:'Mona Youssef',email:'mona@aswanpharma.example',phone:'0114 777 8899',owner:'Hassan',status:'active',since:'2024-05-30'},
    {id:'c8',name:'Giza Furniture Works',contact:'Amr Zaki',email:'amr@gizaworks.example',phone:'0115 888 9900',owner:'Mostafa',status:'prospect',since:'2026-11-27'},
    {id:'c9',name:'Port Said Traders',contact:'Salma Nabil',email:'salma@psctraders.example',phone:'0117 999 0011',owner:'Yara',status:'active',since:'2025-06-09'},
    {id:'c10',name:'Alexandria Clinics Group',contact:'Dr. Rania Fouad',email:'rania@alexclinics.example',phone:'0118 123 4567',owner:'Hassan',status:'active',since:'2023-09-15'}
  ],
  deals:[
    {id:'d1',customerId:'c1',title:'Annual paper contract',value:186000,stage:'proposal',owner:'Yara',daysAgo:2,closeIn:12},
    {id:'d2',customerId:'c2',title:'Toner restock Q1',value:74000,stage:'qualified',owner:'Yara',daysAgo:5,closeIn:20},
    {id:'d3',customerId:'c3',title:'Housekeeping supplies renewal',value:240000,stage:'won',owner:'Mostafa',daysAgo:1,closeIn:0},
    {id:'d4',customerId:'c4',title:'Clinic consumables',value:96000,stage:'qualified',owner:'Mostafa',daysAgo:9,closeIn:18},
    {id:'d5',customerId:'c5',title:'First order: classrooms',value:132000,stage:'new',owner:'Yara',daysAgo:3,closeIn:30},
    {id:'d6',customerId:'c6',title:'Warehouse packaging',value:310000,stage:'new',owner:'Hassan',daysAgo:11,closeIn:45},
    {id:'d7',customerId:'c7',title:'Quarterly pharma packaging',value:158000,stage:'proposal',owner:'Hassan',daysAgo:14,closeIn:9},
    {id:'d8',customerId:'c8',title:'Workshop supplies',value:62000,stage:'new',owner:'Mostafa',daysAgo:16,closeIn:35},
    {id:'d9',customerId:'c9',title:'Paper + cleaning bundle',value:88000,stage:'won',owner:'Yara',daysAgo:6,closeIn:0},
    {id:'d10',customerId:'c10',title:'Clinics group contract',value:420000,stage:'proposal',owner:'Hassan',daysAgo:4,closeIn:7},
    {id:'d11',customerId:'c2',title:'Print house binders',value:39000,stage:'lost',owner:'Yara',daysAgo:21,closeIn:0},
    {id:'d12',customerId:'c4',title:'Filing cabinets',value:54000,stage:'qualified',owner:'Mostafa',daysAgo:7,closeIn:25}
  ],
  tasks:[
    {id:'t1',title:'Send revised quote to Delta Office',dueIn:0,owner:'Yara',done:false,customerId:'c1'},
    {id:'t2',title:'Call Dr. Rania about contract terms',dueIn:0,owner:'Hassan',done:false,customerId:'c10'},
    {id:'t3',title:'Chase Red Sea Logistics for the spec',dueIn:-2,owner:'Hassan',done:false,customerId:'c6'},
    {id:'t4',title:'Book delivery slot for Nile Hotels',dueIn:1,owner:'Mostafa',done:false,customerId:'c3'},
    {id:'t5',title:'Prepare Q1 price list',dueIn:4,owner:'Yara',done:false,customerId:null},
    {id:'t6',title:'Confirm Zahra Clinics order quantities',dueIn:-1,owner:'Mostafa',done:false,customerId:'c4'},
    {id:'t7',title:'Import old spreadsheet contacts',dueIn:2,owner:'Yara',done:true,customerId:null},
    {id:'t8',title:'Follow up on Aswan Pharma proposal',dueIn:3,owner:'Hassan',done:false,customerId:'c7'}
  ],
  won:[
    {m:'Jul',v:214000},{m:'Aug',v:168000},{m:'Sep',v:296000},{m:'Oct',v:242000},{m:'Nov',v:318000},{m:'Dec',v:328000}
  ],
  activity:[
    {who:'Yara',what:'moved Delta Office Group to Proposal',when:'today 09:12'},
    {who:'Mostafa',what:'closed Nile Hotels Supply as Won (240,000 EGP)',when:'today 08:40'},
    {who:'Hassan',what:'created Red Sea Logistics',when:'yesterday 16:05'},
    {who:'Yara',what:'completed "Import old spreadsheet contacts"',when:'yesterday 11:22'}
  ]
};
