/* Venu Glass | MIT | standalone SVG and read-only Home Assistant card */
(()=>{
const catalog=[["Washing machine",["Washing","Rinsing","Spinning","Paused","Done","Off"],"drum"],["Air conditioner",["Cooling","Heating","Fan","Dry","Off"],"ac"],["Hot tub",["On","Heating","Jets","Off"],"water"],["Espresso machine",["Brewing","Ready","Off"],"coffee"],["Smart speaker",["Playing","Paused","Off"],"speaker"],["Smoke detector",["Smoke","Clear"],"sensor"],["Robot vacuum",["Cleaning","Returning","Error","Docked"],"robot"],["Dryer",["Tumbling","Cooling","Done","Off"],"drum"],["TV",["Playing","Paused","Off"],"screen"],["EV charger",["Charging","Done","Idle"],"charger"],["Sprinkler",["Watering","Off"],"water"],["Ceiling fan",["Off","Low","High","Light","Fan light"],"fan"],["Kettle",["Off","Boiling"],"kettle"],["Garage door",["Opening","Open","Closing","Closed"],"shade"],["Water leak sensor",["Leak","Dry"],"water"],["Solar panel",["Producing","Idle"],"solar"],["Video doorbell",["Ringing","Motion","Idle"],"camera"],["Fireplace",["On","Off"],"heat"],["Subwoofer",["On","Playing","Off"],"speaker"],["Up and down pendant",["Down","Up","Both","Off"],"lighting"],["Dishwasher",["Washing","Drying","Done","Off"],"cabinet"],["Aquarium",["On","Off"],"water"],["Sauna",["Heating","Off"],"heat"],["Robot lawn mower",["Mowing","Returning","Error","Docked"],"robot"],["Ambience light bar (black)",["On","Color","Scene","Off"],"lighting"],["Ambience light bar (white)",["On","Color","Scene","Off"],"lighting"],["Bulb (classic)",["On","Off"],"bulb"],["Ceiling light",["On","Off"],"lighting"],["Chandelier",["On","Off"],"lighting"],["Christmas tree",["On","Off"],"lighting"],["Color bulb",["On","Color","Off"],"bulb"],["Corner floor lamp",["On","Gradient","Off"],"lighting"],["Curtain lights",["On","Twinkle","Off"],"lighting"],["Desk lamp",["On","Off"],"lamp"],["Dimmer remote",["Pressed","Idle"],"switch"],["Downlight",["On","Off"],"lighting"],["Filament bulb",["On","Off"],"bulb"],["Floor lamp",["On","Off"],"lamp"],["Floor lamp (classic)",["On","Off"],"lamp"],["Galaxy projector",["On","Off"],"lighting"],["Garden spotlight",["On","Off"],"lighting"],["Gradient light strip",["On","Gradient","Off"],"lighting"],["Icicle lights",["On","Off"],"lighting"],["LED panel",["On","Off"],"lighting"],["LED strip",["On","Color","Off"],"lighting"],["Light bar",["On","Color","Off"],"lighting"],["Light bulb",["Off","On"],"bulb"],["Light sync box",["Syncing","Off"],"lighting"],["Linear light (classic)",["On","Off"],"lighting"],["Mirror light",["On","Off"],"lighting"],["Neon rope light",["On","Color","Off"],"lighting"],["Night light",["On","Off"],"lighting"],["Orb table lamp",["On","Color","Off"],"lamp"],["Outdoor light",["On","Off"],"lighting"],["Outdoor light tree",["On","Off"],"lighting"],["Pendant (classic)",["Down","Up","Both","Off"],"lighting"],["Pendant cluster",["On","Off"],"lighting"],["Pendant light",["On","Off"],"lighting"],["Permanent outdoor lights",["On","Color","Off"],"lighting"],["Portable lamp",["On","Off"],"lamp"],["Rotary dimmer",["Dim","Bright","Off"],"switch"],["Round ceiling light (classic)",["On","Off"],"lighting"],["Scene switch",["Scene1","Scene2","Scene3","Scene4","Idle"],"switch"],["Smart plug",["Off","On"],"plug"],["Spot bulb",["On","Off"],"bulb"],["Spotlight (classic)",["On","Off"],"lighting"],["Table lamp",["Off","On"],"lamp"],["Track lights",["On","Off"],"lighting"],["TV backlight",["On","Off"],"screen"],["Wall sconce",["On","Off"],"lighting"],["Wall switch",["Off","On"],"switch"],["Wall washer",["On","Off"],"lighting"],["Air purifier",["On","High","Off"],"air"],["Bathroom exhaust fan",["On","Off"],"fan"],["Bladeless fan",["On","Off"],"ring"],["Cassette air conditioner",["Cooling","Heating","Fan","Off"],"ac"],["Ceiling fan (classic)",["On","Off"],"fan"],["Ceiling fan with glass globe (5 blades)",["Low","High","Light","Fan light","Off"],"fan"],["Ceiling fan with LED light (3 blades)",["Low","High","Light","Fan light","Off"],"fan"],["Ceiling fan with LED ring (8 blades)",["Low","High","Light","Fan light","Off"],"fan"],["Dehumidifier",["On","Full","Off"],"air"],["Ducted AC slot vent",["Cooling","Heating","Closed"],"ac"],["Evaporative cooler",["On","Off"],"air"],["Floor heating thermostat",["Heating","Off"],"meter"],["Furnace",["Heating","Off"],"heat"],["Heat pump",["Running","Heating","Cooling","Off"],"air"],["Heater (classic)",["Heating","Off"],"heat"],["Humidifier",["On","Off"],"air"],["Modern ceiling fan",["Low","High","Off"],"fan"],["Pellet stove",["On","Off"],"heat"],["Radiator",["Heating","Off"],"heat"],["Smart vent",["Open","Closed"],"ac"],["Space heater",["Heating","Off"],"heat"],["Standing fan",["On","Oscillating","Off"],"fan"],["Thermostat",["Idle","Heating","Cooling","Off"],"meter"],["Towel warmer",["Heating","Off"],"heat"],["Tower fan",["On","Off"],"air"],["Window AC",["Cooling","Fan","Off"],"ac"],["Air fryer",["Cooking","Done","Off"],"pot"],["Blender",["Blending","Off"],"mix"],["Bread maker",["Baking","Off"],"pot"],["Chest freezer",["Open","Alert","Closed"],"fridge"],["Coffee grinder",["Grinding","Off"],"mix"],["Countertop oven",["Baking","Air fry","Off"],"oven"],["Drip coffee maker",["Brewing","Off"],"coffee"],["Dual air fryer",["Cooking","Done","Off"],"pot"],["Egg cooker",["Steaming","Done","Off"],"pot"],["Electric pizza oven",["Preheating","Baking","Ready","Off"],"oven"],["Espresso machine (classic)",["Brewing","Ready","Off"],"coffee"],["Food processor",["Chopping","Off"],"mix"],["French door fridge",["Open","Ice","Closed"],"fridge"],["Fridge",["Open","Alert","Closed"],"fridge"],["Garbage disposal",["Running","Off"],"mix"],["Ice cream maker",["Churning","Done","Off"],"pot"],["Ice maker",["Making","Full","Idle"],"pot"],["Indoor grill",["Grilling","Off"],"grill"],["Induction hob",["Cooking","Off"],"grill"],["Juicer",["Juicing","Off"],"mix"],["Microwave",["Running","Done","Off"],"oven"],["Milk frother",["Frothing","Off"],"mix"],["Multicooker",["Pressure","Air crisp","Done","Off"],"pot"],["Oven",["Heating","Ready","Off"],"oven"],["Portable blender",["Blending","Off"],"mix"],["Pressure cooker",["Pressurizing","Done","Off"],"pot"],["Range hood",["Light","Fan","On","Off"],"hood"],["Rice cooker",["Cooking","Keep warm","Off"],"pot"],["See-through door fridge",["View","Door open","Closed"],"fridge"],["Slushie maker",["Churning","Off"],"mix"],["Smart fridge with screen",["Screen on","Door open","Dispensing","Closed"],"fridge"],["Soup maker",["Cooking","Off"],"pot"],["Sous vide",["Heating","Off"],"pot"],["Sparkling water tap",["Sparkling","Idle"],"tap"],["Stand mixer",["Mixing","Off"],"mix"],["Steam oven",["Steaming","Off"],"oven"],["Toaster",["Toasting","Done","Off"],"toast"],["Waffle maker",["Baking","Done","Off"],"grill"],["Water dispenser",["Dispensing","Filter alert","Idle"],"tap"],["Wine fridge",["Open","Alert","Closed"],"fridge"],["Yogurt maker",["Fermenting","Off"],"pot"],["Top load washer",["Washing","Spinning","Done","Off"],"cabinet"],["Washer dryer stack",["Washer running","Dryer running","Both","Off"],"drum"],["Robot mop",["Mopping","Docked"],"robot"],["Robot vacuum (classic)",["Cleaning","Docked"],"robot"],["Window cleaning robot",["Cleaning","Idle"],"robot"],["Alarm panel",["Armed","Triggered","Arming","Disarmed"],"keypad"],["Door chime",["Chiming","Idle"],"bell"],["Doorbell (classic)",["Ringing","Idle"],"bell"],["Fingerprint lock",["Unlocking","Unlocked","Denied","Locked"],"lock"],["Fire sprinkler",["Activated","Standby"],"spray"],["Front door",["Open","Locked","Closed"],"shade"],["Garage door opener",["Opening","Closing","Idle"],"remote"],["Gate",["Opening","Open","Closed"],"shade"],["Home status",["Away","Night","Vacation","Armed","Home"],"house"],["House (classic)",["Lights on","Lights off"],"house"],["Indoor camera",["Live","Privacy"],"camera"],["Indoor siren",["Alarm","Idle"],"bell"],["Intercom",["Calling","Idle"],"keypad"],["Keypad (classic)",["Awake","Idle"],"keypad"],["Lock (classic)",["Unlocked","Locked"],"lock"],["Outdoor siren",["Alarm","Idle"],"bell"],["Panic button",["Pressed","Idle"],"switch"],["PTZ dome camera",["Tracking","Idle"],"camera"],["Security camera",["Recording","Motion","Idle"],"camera"],["Smart key lockbox",["Open","Locked"],"lock"],["Smart lock",["Locked","Unlocked","Jammed"],"lock"],["Smart safe",["Unlocked","Locked"],"lock"],["Swing gate",["Opening","Open","Closed"],"shade"],["Video recorder (NVR)",["Recording","Idle"],"receiver"],["Water shutoff valve",["Closed","Open"],"water"],["Window",["Open","Closed"],"shade"],["CO detector",["Alarm","Clear"],"sensor"],["CO2 monitor",["Moderate","Poor","Good"],"sensor"],["Door sensor",["Closed","Open"],"sensor"],["Gas detector",["Alarm","Clear"],"sensor"],["Glass break sensor",["Detected","Clear"],"sensor"],["Humidity sensor",["Normal","Humid","Dry"],"meter"],["Motion sensor",["Clear","Detected"],"sensor"],["Plant sensor",["Thirsty","Ok"],"sensor"],["Temperature sensor",["Normal","Hot","Cold"],"meter"],["Vibration sensor",["Vibrating","Idle"],"sensor"],["Window sensor",["Open","Closed"],"sensor"],["Battery level",["High","Half","Low","Critical","Charging","Full"],"battery"],["Battery wall",["Charging","Discharging","Idle"],"battery"],["Electrical panel",["Active","Tripped","Idle"],"keypad"],["Energy flow",["Solar to home","Solar to grid","Grid to home","Battery to home","Idle"],"flow"],["Energy meter",["Active","Idle"],"meter"],["Energy monitor",["Active","Idle"],"meter"],["Heat pump water heater",["Heating","Off"],"heat"],["Home battery",["Charging","Discharging","Low","Idle"],"battery"],["Power strip",["On","Off"],"strip"],["Propane tank",["Half","Low","Full"],"tank"],["Solar inverter",["Producing","Idle"],"inverter"],["Solar water heater",["Heating","Boost","Idle"],"heat"],["Standby generator",["Running","Exercising","Off"],"motor"],["Tankless water heater",["Heating","Idle"],"heat"],["UPS",["On battery","Online"],"battery"],["Water heater",["Heating","Off"],"heat"],["Water heater switch",["On","Timer","Off"],"switch"],["Wireless charger",["Charging","Idle"],"ring"],["Bird feeder camera",["Bird detected","Idle"],"camera"],["Fire pit",["On","Off"],"heat"],["Floodlight camera",["Light","Motion","Idle"],"camera"],["Fountain (classic)",["On","Off"],"water"],["Greenhouse roof vent",["Open","Closed"],"roof"],["Hose tap timer",["Watering","Off"],"water"],["Irrigation controller",["Zone1","Zone2","Zone3","Zone4","Idle"],"keypad"],["Irrigation zones",["Zone1","Zone2","Zone3","Zone4","Rain delay","Off"],"water"],["Louvered pergola",["Open","Moving","Closed"],"roof"],["Mailbox",["Mail","Empty"],"mail"],["Path lights",["On","Off"],"lighting"],["Patio heater",["On","Off"],"heat"],["Pellet smoker",["Smoking","Searing","Off"],"grill"],["Pond pump",["Running","Off"],"water"],["Pool heat pump",["Heating","Off"],"air"],["Pool pump",["Running","Heating","Off"],"water"],["Pool robot",["Cleaning","Idle"],"robot"],["Rain sensor",["Rain","Dry"],"water"],["Rock speaker",["Playing","Off"],"speaker"],["Salt chlorinator",["Chlorinating","Idle"],"keypad"],["Solar garden light",["On","Off"],"lighting"],["String lights",["On","Off"],"lighting"],["Trash bin",["Open","Full","Closed"],"bin"],["Water tank level",["Half","Low","Filling","Full"],"water"],["Water valve",["Open","Closed"],"water"],["Weather station",["Windy","Rain","Calm"],"station"],["Wood-fired oven",["Lit","Baking","Off"],"oven"],["Amplifier (classic)",["On","Off"],"receiver"],["AV receiver",["On","Playing","Off"],"receiver"],["Bookshelf speaker",["On","Playing","Off"],"speaker"],["Bookshelf speakers pair",["On","Playing","Off"],"speaker"],["Ceiling speaker",["Playing","Off"],"speaker"],["DAB radio",["Playing","Off"],"receiver"],["Floor speaker",["On","Playing","Off"],"speaker"],["Floor speakers pair",["On","Playing","Off"],"speaker"],["Game console",["On","Off"],"game"],["Handheld console",["On","Off"],"game"],["Hi-fi streamer",["Playing","Off"],"receiver"],["Hi-fi system",["On","Playing","Off"],"receiver"],["Motorized projector screen",["Down","Moving","Up"],"screen"],["Portable speaker",["Playing","Off"],"speaker"],["Projector",["On","Off"],"project"],["Smart display",["On","Off"],"screen"],["Smart speaker (modern)",["On","Playing","Grouped","Off"],"speaker"],["Smart speaker mini",["On","Playing","Grouped","Off"],"speaker"],["Soundbar",["Playing","Off"],"bar"],["Speaker (classic)",["Playing","Off"],"speaker"],["Stereo amplifier",["On","Playing","Off"],"receiver"],["Streaming box",["Playing","Off"],"receiver"],["Streaming cube",["On","Playing","Off"],"receiver"],["Streaming stick",["Playing","Idle"],"remote"],["Tube amplifier",["Warming","Playing","Off"],"receiver"],["Turntable",["Playing","Off"],"disc"],["Voice assistant",["Listening","Speaking","Idle"],"speaker"],["3D printer",["Printing","Done","Idle"],"print"],["Access point",["Online","Busy","Offline"],"router"],["Computer",["On","Off"],"screen"],["Laptop",["On","Off"],"screen"],["Mesh Wi-Fi",["Online","Busy","Offline"],"router"],["Mini PC",["On","Off"],"receiver"],["Modem",["Online","Offline"],"router"],["NAS server",["Active","Idle"],"cabinet"],["Network switch",["Active","Idle"],"router"],["Printer",["Printing","Low ink","Idle"],"print"],["Router",["Offline","Online","Traffic"],"router"],["Smart hub",["Pairing","Idle"],"router"],["Tablet",["On","Off"],"screen"],["Awning",["Extended","Moving","Retracted"],"shade"],["Baby monitor",["Sound","Night","Idle"],"screen"],["Blinds (classic)",["Open","Moving","Closed"],"shade"],["Boy",["On","Off"],"person"],["Brothers",["On","Off"],"person"],["Car",["Charging","Unlocked","Parked"],"car"],["Car (classic)",["Charging","Parked"],"car"],["Curtains",["Open","Moving","Closed"],"shade"],["E-bike",["Charging","Idle"],"bike"],["Electric recliner",["Reclined","Moving","Upright"],"chair"],["Electric toothbrush",["Brushing","Charging","Docked"],"brush"],["Exercise bike",["Riding","Off"],"bike"],["Gas meter",["Flowing","Idle"],"meter"],["Girl",["On","Off"],"person"],["Massage chair",["Massage","Off"],"chair"],["Person presence",["Home","Away"],"person"],["Pet camera with treat toss",["Tossing","Idle"],"camera"],["Pet door",["Open","Locked","Closed"],"shade"],["Pet feeder",["Feeding","Empty","Idle"],"tap"],["Pet fountain",["Flowing","Off"],"water"],["Roller shutter",["Open","Moving","Closed"],"shade"],["Rowing machine",["Rowing","Off"],"fitness"],["Self-cleaning litter box",["Cleaning","Full","Idle"],"bin"],["Sisters",["On","Off"],"person"],["Skylight window",["Open","Closed"],"shade"],["Smart bassinet",["Rocking","Idle"],"bed"],["Smart bed",["Occupied","Heating","Empty"],"bed"],["Smart button",["Pressed","Idle"],"switch"],["Smart mirror",["On","Off"],"screen"],["Smart scale",["Weighing","Idle"],"meter"],["Stairlift",["Moving","Idle"],"chair"],["Sump pump",["Pumping","Alarm","Idle"],"water"],["Teen boy",["On","Off"],"person"],["Teen girl",["On","Off"],"person"],["Treadmill",["Running","Off"],"fitness"],["Venetian blinds",["Open","Moving","Closed"],"shade"],["Wall tablet",["On","Off"],"screen"],["Water meter",["Flowing","Idle"],"meter"],["Water softener",["Regenerating","Idle"],"tank"],["Weather",["Partly cloudy","Cloudy","Rain","Storm","Snow","Fog","Windy","Clear night","Cloudy night","Sunny"],"weather"],["Weather (classic)",["Partly cloudy","Cloudy","Rain","Night","Night cloudy","Sunny"],"weather"],["Grid voltage",["Live","Alert","Offline"],"grid"]];
const esc=x=>String(x).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const slug=x=>x.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/-$/,'');
let serial=0;
function art(index,state,flat=false){
const [name,states,type]=catalog[index],p='vg'+(++serial)+'-',id=x=>'url(#'+p+x+')';
const idle=/^(off|idle|standby|docked|closed|offline|inactive|unavailable|unknown|empty|away|parked|disarmed|lights off|paused|privacy)$/i.test(state);
const danger=/^(alert|alarm|error|jammed|tripped|poor|denied|smoke|leak|triggered|critical|filter alert|low ink)$/i.test(state);
const color=idle?'#859aad':danger?'#ff625d':/heat|warm|hot|cook|baking|light|boil|fire|sun/i.test(state)||['bulb','lamp','lighting','heat'].includes(type)?'#ffbb52':/charging|ready|good|producing|online|full/i.test(state)?'#56e7ab':'#66dafa';
const metal=flat?'#cbd9df':id('steel'),dark=flat?'#344255':id('slate'),black='#101d30',blue=flat?color:id('blue'),white='#effaff';
const r=(x,y,w,h,b,f)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+b+'" fill="'+f+'"/>',c=(x,y,a,f)=>'<circle cx="'+x+'" cy="'+y+'" r="'+a+'" fill="'+f+'"/>',l=(d,f=metal,w=4)=>'<path d="'+d+'" fill="none" stroke="'+(f===metal?'#b7c5d4':f)+'" stroke-width="'+w+'" stroke-linejoin="round" stroke-linecap="round"/>',many=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join(''),g=(t,x)=>'<g transform="'+t+'">'+x+'</g>',spin=(x,y,b)=>'<g>'+b+(idle||state==='Light'||state==='Done'?'':'<animateTransform attributeName="transform" type="rotate" from="0 '+x+' '+y+'" to="360 '+x+' '+y+'" dur="'+(state==='High'||state==='Spinning'?.65:2.6)+'s" repeatCount="indefinite"/>')+'</g>';
const pulse=b=>'<g>'+b+(idle?'':'<animate attributeName="opacity" values=".45;1;.45" dur="'+(danger?.8:2.8)+'s" repeatCount="indefinite"/>')+'</g>';
const grad=(n,a)=>'<linearGradient id="'+p+n+'" x2="0.35" y2="1">'+a.map((f,i)=>'<stop offset="'+i/(a.length-1)+'" stop-color="'+f+'"/>').join('')+'</linearGradient>';
let defs=grad('steel',['#8597aa','#ffffff','#c1cddc','#78889b','#dce6ed'])+grad('slate',['#65798d','#29394c','#0c1522'])+grad('blue',idle?['#718094','#38485c','#1c293e']:['#57baff','#195dcc','#062562'])+'<linearGradient id="'+p+'shine"><stop stop-color="white" stop-opacity="0"/><stop offset=".55" stop-color="white" stop-opacity=".8"/><stop offset="1" stop-color="white" stop-opacity="0"/></linearGradient>';
let b='',led=pulse(c(80,96,3,color)),waves=many(3,i=>pulse(l('M'+(58+i*22)+' 76q-10 10 0 21t0 19',color,3)));
switch(type){
case 'solar':
defs+='<clipPath id="'+p+'clip">'+r(0,0,120,68,3,'white')+'</clipPath>';
b=l('M18 110L42 43 53 110 M120 110L149 40 155 110',metal,6)+l('M12 112h13m89 0h14m21 0h9',black,5)+g('matrix(1 0 -.29 1 34 24)',r(-4,-1,129,77,5,dark)+r(-4,-4,128,76,4,metal)+r(0,0,120,68,2,blue)+many(24,i=>g('translate('+i%6*20+' '+Math.floor(i/6)*17+')',l('M2 0H18L20 2V15L18 17H2L0 15V2Z','#cbe6ff',.65)))+(idle?'':'<g clip-path="url(#'+p+'clip)"><g><animateTransform attributeName="transform" type="translate" values="-70 0;175 0;175 0" keyTimes="0;.68;1" dur="3.6s" repeatCount="indefinite"/>'+g('skewX(-26)',r(0,0,52,68,0,id('shine')))+'</g></g>'));break;
case 'grid':b=l('M45 111L80 11 115 111M32 42H128L80 20 32 42M20 68H140L80 46 20 68M53 91L103 68 62 68 108 91 53 91',metal,5)+pulse(l('M20 70v10M140 70v10M32 44v9M128 44v9',color));break;
case 'inverter':case 'battery':b=r(39,11,82,101,12,dark)+r(36,9,82,98,12,metal)+r(46,24,62,52,6,black)+(type==='battery'?many(4,i=>r(52,62-i*11,50,7,2,i<({Half:2,Low:1,Critical:1}[state]||4)?color:dark)):pulse(l('M52 52h10l9-16 12 29 8-13h11',color,3)))+r(66,90,25,4,2,color);break;
case 'plug':b=r(40,21,86,92,21,dark)+r(34,14,88,93,21,metal)+c(78,56,32,dark)+c(78,56,28,'#b8c4d2')+c(65,58,5,black)+c(91,58,5,black)+c(78,41,4,black)+led;break;
case 'fan':{
let blades=({77:5,78:3,79:8})[index]||4;
b=r(61,3,38,10,5,metal)+l('M80 12V59',metal,5)+g('translate(0 43) scale(1 .31)',spin(80,62,many(blades,i=>g('rotate('+i*360/blades+' 80 62)','<path d="M81 56L145 45Q155 47 152 67L85 71Z" fill="'+(index===78?'#af7850':metal)+'"/>'))))+r(57,39,46,23,9,metal)+r(62,61,36,8,4,dark)+c(80,74,12,/light/i.test(state)?'#fff3a4':metal);break}

case 'drum':b=r(36,9,88,106,9,metal)+r(43,16,74,14,4,black)+c(54,23,4,color)+c(80,71,36,dark)+c(80,71,29,blue)+spin(80,71,l('M57 71a23 23 0 0 1 33-21M101 79a23 23 0 0 1-27 14',white,4));break;
case 'ac':b=r(9,17,142,56,10,metal)+r(21,55,118,14,4,black)+l('M25 62h110','#8294a7',2)+c(131,36,3,color)+(idle?'':waves);break;
case 'screen':b=l('M80 80v23m-28 4h56',metal,9)+r(9,14,142,80,7,metal)+r(13,18,134,71,5,idle?black:blue)+(idle?'':pulse(l('M22 72l22-20 20 11 24-29 23 20 26-16',white,3)));break;
case 'house':b=r(32,49,96,63,5,metal)+l('M14 61L80 12 146 61',dark,13)+r(68,72,24,40,3,dark)+r(42,66,16,20,2,color)+r(101,66,16,20,2,color);break;
case 'speaker':b=r(46,8,68,106,10,dark)+c(80,32,13,black)+c(80,32,8,metal)+c(80,77,29,black)+pulse(c(80,77,24,color))+c(80,77,21,dark)+c(80,77,9,black);break;
case 'robot':b=r(20,50,120,50,25,dark)+'<ellipse cx="80" cy="55" rx="60" ry="34" fill="'+metal+'"/>'+c(80,47,15,dark)+pulse(c(80,47,8,color))+r(53,88,54,5,2,color);break;
case 'lamp':if(index===33){b=r(25,103,71,10,5,metal)+l('M55 102L35 61 79 19 96 30',metal,7)+c(35,61,7,dark)+g('rotate(-32 101 40)',r(84,19,34,26,10,metal)+r(78,39,46,9,4,metal)+r(81,47,40,5,2,color));break}b=l('M80 52V106M54 108H106',metal,7)+'<path d="M51 15H109L125 65H35Z" fill="'+metal+'"/>'+pulse(l('M39 65h82',color,6));break;
case 'lighting':if(index===19){b=r(6,9,148,16,2,metal)+l('M49 25v62M111 25v62',metal,2)+r(19,83,122,15,7,metal)+(idle?'':r(22,97,116,5,2,color));break}b=l('M48 12v37M112 12v37',metal,3)+r(11,45,138,20,7,dark)+pulse(r(16,59,128,8,4,color))+many(5,i=>c(32+i*24,74,3,color));break;
case 'bulb':defs+='<radialGradient id="'+p+'bulb" cx=".34" cy=".24" r=".8"><stop stop-color="white"/><stop offset=".55" stop-color="'+(idle?'#ccd0d4':'#ffefc8')+'"/><stop offset="1" stop-color="'+(idle?'#767e86':'#ffc964')+'"/></radialGradient>';b=r(64,65,32,45,10,metal)+many(3,i=>l('M64 '+(85+i*8)+'h32',dark,4))+c(80,45,36,id('bulb'));break;
case 'camera':b=r(48,91,64,18,8,metal)+r(36,13,88,82,27,metal)+c(80,54,34,black)+c(80,54,22,blue)+c(80,54,14,black)+c(73,47,5,white)+pulse(c(110,27,4,color));break;
case 'lock':b=l(state==='Unlocked'?'M57 63V34a23 23 0 0 1 46 0':'M57 63V34a23 23 0 0 1 46 0V63',metal,12)+r(40,51,80,60,10,dark)+c(80,76,9,color)+l('M80 76v17',color,7);break;
case 'router':b=l('M32 72L20 16M128 72L140 16M80 72V10',metal,6)+r(12,63,136,39,11,dark)+pulse(many(6,i=>c(35+18*i,83,3,color)));break;
case 'coffee':b=r(29,8,102,108,12,dark)+r(34,12,92,95,6,black)+r(33,11,94,10,4,metal)+many(8,i=>l('M'+(40+i*11)+' 14v4',dark,2))+r(44,27,72,22,5,dark)+r(63,29,34,17,2,black)+l('M73 37l4 4 10-9',color,3)+c(52,37,4,metal)+c(108,37,4,metal)+r(42,53,76,45,4,'#050911')+r(63,50,34,12,2,metal)+l('M50 52v24l4 6',metal,3)+pulse(l('M80 42v36','#d89956',4))+c(94,88,7,white)+c(94,88,4,black)+r(64,80,30,16,5,metal)+r(39,98,82,6,2,metal)+many(8,i=>l('M'+(46+i*9)+' 99v4',dark,2));break;
case 'oven':case 'fridge':b=r(34,8,92,105,8,metal)+r(40,15,80,24,4,dark)+c(54,27,5,color)+r(40,44,80,61,4,type==='oven'?black:metal)+l('M49 53h62',dark,5)+pulse(r(51,88,58,5,2,color));break;
case 'shade':b=r(29,10,102,103,5,metal)+r(36,17,88,90,3,black)+many(state==='Open'?2:state==='Closed'?10:6,i=>r(37,18+i*9,86,8,2,metal))+led;break;
case 'person':b=c(80,37,26,metal)+r(40,68,80,43,20,dark)+led;break;
case 'car':b=r(29,83,20,27,6,black)+r(111,83,20,27,6,black)+r(33,23,94,61,18,metal)+r(41,30,78,40,10,blue)+r(14,61,132,36,9,metal)+c(34,77,9,color)+c(126,77,9,color)+r(56,75,48,14,5,black);break;
case 'water':b='<path d="M80 5Q10 92 66 110Q80 115 94 110Q150 92 80 5" fill="'+blue+'"/>'+pulse(l('M56 72q0 21 18 24',white,5));break;
case 'heat':b=r(25,20,110,84,8,dark)+many(6,i=>r(34+i*16,28,12,68,5,metal))+pulse(l('M40 104h80',color,6));break;
case 'weather':b=c(97,44,28,/night/i.test(state)?metal:'#ffd274')+(/sunny/i.test(state)?'':c(52,65,24,metal)+c(84,59,30,metal)+r(27,61,110,31,16,metal))+(/rain|snow|storm/i.test(state)?pulse(many(5,i=>l('M'+(45+i*18)+' 98l-5 11',color))):'');break;
case 'meter':case 'sensor':b=c(80,60,51,metal)+c(80,60,44,black)+l('M47 68a34 34 0 1 1 66 0',color,5)+l('M80 64l'+(idle?'-24 -4':'19 -22'),white,5)+c(80,64,6,metal)+led;break;
case 'switch':b=r(36,13,88,97,11,metal)+r(51,24,58,73,8,dark)+r(54,idle?41:26,52,54,5,metal)+pulse(r(71,85,18,4,2,color));break;
case 'charger':b=l('M109 38q40 85 12 69L98 96',black,7)+r(32,9,77,104,16,metal)+r(41,19,59,49,9,dark)+pulse(l('M76 25L61 47h17L66 61',color))+c(70,87,10,black);break;
case 'kettle':b=l('M105 45Q157 41 112 88',metal,10)+l('M52 69L27 43 54 51',metal,11)+r(44,32,70,74,21,metal)+r(53,27,52,9,4,dark)+r(43,103,74,9,4,dark)+r(74,47,12,43,6,blue)+led;break;
case 'cabinet':b=r(31,8,98,106,8,metal)+r(38,17,84,24,5,dark)+r(43,46,74,59,4,index===260?dark:metal)+many(index===260?5:1,i=>l('M54 '+(53+i*11)+'h52',black,4))+c(110,28,4,color);break;
case 'air':b=r(43,8,74,106,18,metal)+many(index===96?14:9,i=>r(53,19+i*5,54,3,1,dark))+led;break;
case 'ring':b=r(53,97,54,14,5,dark)+c(80,55,48,metal)+c(80,55,40,dark)+pulse(c(80,55,34,color))+c(80,55,30,black);break;
case 'pot':b=r(31,27,98,82,20,metal)+r(24,35,112,12,5,dark)+r(62,16,36,12,6,dark)+r(46,53,68,42,8,black)+pulse(l('M66 73h28',color,6))+(index===105?l('M80 42v62',metal):'');break;
case 'mix':b=r(45,76,70,35,9,metal)+l('M102 29Q152 32 104 62',metal,8)+'<path d="M46 19H114L103 76H57Z" fill="'+blue+'"/>'+r(41,12,78,10,4,dark)+spin(80,50,l('M63 50h34M80 33v34',white,4))+led;break;
case 'grill':b=r(14,31,136,66,10,metal)+r(20,37,124,51,8,black)+many(2,i=>c(49+i*62,62,22,color)+c(49+i*62,62,18,dark)+c(49+i*62,62,10,color));break;
case 'hood':case 'roof':b=r(56,9,48,55,5,metal)+'<path d="M55 45H105L149 79H11Z" fill="'+metal+'"/>'+r(10,78,140,14,5,dark)+l('M36 89h88',color);break;
case 'tap':b=l('M37 93V48Q37 5 89 27Q110 35 110 51',metal,13)+r(22,92,116,15,7,dark)+(!idle?pulse(l('M110 58V92',color,5)):'')+r(85,76,48,18,6,metal);break;
case 'toast':b=many(2,i=>r(43+38*i,16,33,56,7,'#c57934'))+r(25,41,110,63,13,metal)+l('M128 54v31',dark)+led;break;
case 'keypad':b=r(40,7,80,108,8,metal)+r(48,15,64,28,4,black)+r(56,23,48,9,3,color)+many(9,i=>c(58+i%3*22,57+Math.floor(i/3)*19,7,dark));break;
case 'bell':b=r(33,89,94,18,5,metal)+r(44,21,72,68,28,dark)+pulse(r(49,26,62,61,26,color))+l('M60 55l6-12',white);break;
case 'spray':b=r(41,17,78,15,6,metal)+l('M80 26v37M60 63h40',metal,9)+(!idle?many(5,i=>l('M80 69L'+(22+i*29)+' 107',color,3)):'');break;
case 'remote':b=g('rotate(24 80 60)',r(54,8,52,104,9,dark)+c(80,37,15,metal)+c(80,37,7,color)+many(3,i=>r(65,62+11*i,30,5,2,metal)));break;
case 'receiver':case 'bar':b=r(9,40,142,index===244?36:56,9,dark)+c(34,60,14,metal)+r(59,51,68,20,3,black)+many(6,i=>r(65+i*10,56,5,10,2,color));break;
case 'flow':b=l('M30 94L80 24 130 94Z',metal,6)+many(3,i=>c(30+i*50,i===1?24:94,19,dark)+c(30+i*50,i===1?24:94,11,color))+(!idle?'<circle r="5" fill="white"><animateMotion path="M30 94L80 24 130 94Z" dur="3s" repeatCount="indefinite"/></circle>':'');break;
case 'strip':b=r(8,40,144,50,13,metal)+many(3,i=>c(34+42*i,65,17,dark)+c(28+i*42,65,3,black)+c(40+i*42,65,3,black))+c(139,65,5,color);break;
case 'tank':b=r(47,22,66,91,24,metal)+r(60,8,40,18,6,dark)+r(47,53,66,20,3,color);break;
case 'motor':b=r(13,22,134,81,12,dark)+r(24,32,112,61,8,metal)+c(60,63,26,black)+spin(60,63,l('M44 63h32M60 47v32',metal,6))+c(115,62,8,color);break;
case 'mail':case 'bin':b=r(38,30,84,79,9,metal)+r(30,21,100,17,5,dark)+l('M55 53h50',black,6)+pulse(r(66,72,28,12,4,color));break;
case 'station':b=l('M80 108V15M40 50H120M51 108H109',metal,8)+spin(80,50,many(3,i=>g('rotate('+i*120+' 80 50)',l('M80 50h36',metal)+c(116,50,10,color))));break;
case 'game':b=r(20,31,120,60,29,metal)+c(46,72,23,metal)+c(114,72,23,metal)+l('M36 57h24M48 45v24',black,7)+c(111,51,7,color)+c(124,64,6,black);break;
case 'project':b=r(11,31,138,65,12,metal)+c(107,64,28,dark)+c(107,64,21,blue)+c(101,60,10,white)+many(5,i=>l('M'+(23+i*10)+' 55v21',dark));break;
case 'disc':b=r(22,8,116,107,6,metal)+spin(73,61,c(73,61,48,black)+c(73,61,14,color)+c(73,22,4,white))+l('M121 27v36l-19 18',metal,5);break;
case 'print':b=r(42,10,76,48,4,white)+r(18,36,124,55,8,dark)+r(34,70,92,12,3,black)+r(44,76,72,35,2,metal)+c(124,51,4,color)+l('M55 87h47M55 95h34',dark,2);break;
case 'bike':b=many(2,i=>c(35+i*90,79,31,dark)+c(35+i*90,79,24,metal))+l('M35 79L66 31 83 79 35 79 105 38 125 79 99 22H118M52 31H77',color,6);break;
case 'bed':b=r(13,39,13,70,6,metal)+r(24,59,40,18,8,white)+r(26,70,123,27,8,metal)+l('M140 91v15',metal,7);break;case 'chair':b=r(19,24,41,index===291?47:74,12,metal)+r(28,66,111,37,10,dark)+r(39,55,99,28,12,metal)+r(42,98,9,15,3,metal)+r(118,98,9,15,3,metal)+led;break;
case 'brush':b=r(70,46,20,68,8,metal)+l('M80 50V11',metal,7)+r(80,10,17,22,4,color)+led;break;
case 'fitness':b=l('M18 99H140L119 31H93M115 45H85',metal,8)+r(18,86,121,17,8,dark)+r(26,87,99,5,2,color);break;
}
if(idle&&type==='coffee')b=b.replace(pulse(l('M80 42v36','#d89956',4)),'');
if(!idle){
if(type==='coffee'&&state!=='Brewing')b=b.replace(pulse(l('M80 42v36','#d89956',4)),'');
if(['pot','coffee','kettle','heat','toast','grill'].includes(type)&&!['Ready','Done'].includes(state))b+=many(3,i=>'<path d="M'+(67+i*13)+' 32q-7-6 0-13t0-14" fill="none" stroke="white" stroke-width="2"><animate attributeName="opacity" values="0;.85;0" dur="2s" begin="'+i*.35+'s" repeatCount="indefinite"/><animateTransform attributeName="transform" type="translate" values="0 6;0 -5" dur="2s" repeatCount="indefinite"/></path>');
if(type==='fan'&&state!=='Light')b+=many(2,i=>'<ellipse cx="80" cy="'+(87+16*i)+'" rx="43" ry="2" fill="#dcffff"><animate attributeName="opacity" values="0;.5;0" dur="1.8s" begin="'+i*.7+'s" repeatCount="indefinite"/></ellipse>');
if(type==='speaker'||type==='router'||type==='bell')b+='<circle cx="80" cy="61" r="34" fill="none" stroke="'+color+'" stroke-width="2"><animate attributeName="r" values="34;60" dur="1.9s" repeatCount="indefinite"/><animate attributeName="opacity" values=".85;0" dur="1.9s" repeatCount="indefinite"/></circle>';
if(['lamp','bulb','fan'].includes(type)&&!(type==='fan'&&!/light/i.test(state))){defs+='<radialGradient id="'+p+'halo"><stop stop-color="#fffad6"/><stop offset=".36" stop-color="#ffd379" stop-opacity=".6"/><stop offset="1" stop-color="#ffb957" stop-opacity="0"/></radialGradient>';b+=c(80,type==='bulb'?45:74,45,id('halo'))}
if(type==='battery'&&/charging/i.test(state))b+=pulse(r(54,state==='Charging'?28:61,46,6,2,white));
if(type==='robot'&&/clean|mop|mow|return/i.test(state))b='<g>'+b+'<animateTransform attributeName="transform" type="translate" values="-9 0;9 0;-9 0" dur="4s" repeatCount="indefinite"/></g>';
if(type==='shade'&&/opening|closing|moving/i.test(state))b+=l('M66 72l14 '+(state==='Closing'?14:-14)+' 14 '+(state==='Closing'?-14:14),color,5);
if(type==='meter')b+=pulse(c(80,87,3,color));
if(type==='grid'||type==='inverter')b+='<circle r="3" fill="white"><animateMotion path="'+(type==='grid'?'M32 42H128':'M52 52h10l9-16 12 29 8-13h11')+'" dur="2s" repeatCount="indefinite"/></circle>';
if(type!=='solar'&&type!=='fan'&&type!=='weather')b+=pulse(r(70,116,20,2,1,color));
}
return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 164 124" role="img"><title>'+esc(name+' · '+state)+'</title><defs>'+defs+'</defs><ellipse cx="82" cy="112" rx="66" ry="6" opacity=".22"/><g opacity="'+(idle?.73:1)+'">'+b+'</g></svg>'
}
const css=`
*{box-sizing:border-box}
article{--tone:255,188,101;position:relative;isolation:isolate;display:flex;flex-direction:column;justify-content:end;min-width:0;height:125px;color:#fcfbff;font:14px system-ui;border-radius:21px;padding:12px 13px;background:linear-gradient(168deg,#ffffff18,transparent 50%),#181b28b8;box-shadow:inset 0 1px 0 #ffffff58,inset 0 0 0 1px #ffffff12,0 9px 23px #05061625;backdrop-filter:blur(16px)}
article:before{content:"";position:absolute;inset:0;border-radius:inherit;background:radial-gradient(ellipse 86% 130% at 6% 110%,rgba(var(--tone),.45),transparent),linear-gradient(100deg,rgba(var(--tone),.11),transparent 80%);z-index:-1}
article.off:before{opacity:.06}article>svg:first-child{position:absolute;top:-31px;left:8px;width:82px;max-width:56%;filter:drop-shadow(0 6px 4px #01041583)}
article.inset>svg:first-child{left:50%;transform:translateX(-50%);top:-20px}
article.inset:before{background:radial-gradient(ellipse at 50% 40%,rgba(var(--tone),.46),transparent 79%)}
article.flat{background:#202536;box-shadow:none}article.flat:before{display:none}
article b,article small{display:block;position:relative;overflow-wrap:anywhere;line-height:1.25;text-shadow:0 1px 3px #0006}
article small{color:rgb(var(--tone));font-weight:550;margin-top:3px;font-size:13px}
article em{position:absolute;right:12px;top:9px;font:700 21px system-ui;letter-spacing:-.8px}
article .sea{position:absolute;inset:0;border-radius:inherit;overflow:hidden;z-index:-1}
.sea svg{position:absolute;bottom:0;width:200%;height:74%;animation:tide 11s ease-in-out infinite alternate;color:rgb(var(--tone))}
.sea svg+svg{animation-duration:7s;animation-direction:alternate-reverse;opacity:.68;height:68%}
@keyframes tide{from{transform:translateX(-48%)}to{transform:translateX(0)}}
article .chart{position:absolute;bottom:6px;right:10px;width:42%;height:33px;opacity:.95}
article .history{font:11px system-ui;color:#e0e4f2;position:absolute;right:10px;top:13px}
article .pills{display:flex;gap:5px;flex-wrap:wrap;position:absolute;right:10px;top:16px;max-width:65%;justify-content:end}
article .pills span{background:#11121d73;backdrop-filter:blur(8px);padding:6px 10px;border-radius:30px;border:1px solid #ffffff23;font-size:12px}
article .beam{position:absolute;inset:0;overflow:hidden;border-radius:inherit;pointer-events:none;z-index:-1}
.beam:before{content:"";position:absolute;top:0;left:5px;width:89px;height:80px;clip-path:polygon(34% 0,66% 0,100% 100%,0 100%);background:linear-gradient(rgba(var(--tone),.57),transparent);filter:blur(6px)}
.still *{animation:none!important}
article{height:105px;padding:11px}article>svg:first-child{top:-30px;left:5px;width:83px}
article.inset{justify-content:center;height:auto;min-height:86px;padding:12px 12px 12px 83px}
article.inset>svg:first-child{top:50%;left:8px;width:68px;transform:translateY(-50%)}
article.inset em,article.inset .pills{position:static;order:3;font-size:14px;justify-content:start;margin-top:3px;max-width:100%}
article.inset .chart{position:static;width:100%;height:26px}
article.inset .history{position:static;font-size:10px}
article:has(.sea){min-height:126px}
article:has(.sea):before{background:linear-gradient(transparent 39%,rgba(var(--tone),.18))}
article .sea{animation:pour 1.5s ease-out both}
@keyframes pour{from{clip-path:inset(100% 0 0)}to{clip-path:inset(0)}}
article:has(.chart) small{max-width:55%;font-size:12px}article:has(.chart){height:118px}article.inset:has(.chart){height:auto}
article:has(.chart) b{margin-bottom:7px}
article.inset:has(.chart) small{max-width:100%}
article:has(.pills):not(.inset) .pills{top:19px}
article:has(.sea) .pills{max-width:45%}
article .beam:before{filter:blur(12px);opacity:.6}
article:before,article .beam{opacity:var(--intensity,1)}
article.off:before{opacity:.03}
article.off>svg:first-child{filter:grayscale(1) drop-shadow(0 6px 4px #0005)}
article .sky{background:linear-gradient(#3d92fc9c,transparent 35%,transparent 65%,#ffb03d99);position:absolute;inset:0 auto 0 13px;width:68px;z-index:-1}
@media(prefers-reduced-motion:reduce){.sea svg,article .sea{animation:none}}
`;
function waves(){
let n='ocean'+(++serial);
return '<div class="sea">'+[0,1].map((v)=>`<svg viewBox="0 0 800 110" preserveAspectRatio="none"><defs><linearGradient id="${n+v}" x2="0" y2="1"><stop stop-color="currentColor" stop-opacity=".57"/><stop offset=".28" stop-color="currentColor" stop-opacity=".24"/><stop offset="1" stop-color="currentColor" stop-opacity=".03"/></linearGradient></defs><path d="M0 35Q100 ${v?67:4} 200 35T400 35T600 35T800 35V112H0Z" fill="url(#${n+v})" stroke="currentColor" stroke-opacity=".23"/>${Array.from({length:18},(_,j)=>'<circle cx="'+(j*47)+'" cy="'+(55+(j*29)%51)+'" r="'+(j%3+.6)*.65+'" fill="currentColor" opacity=".48"/>').join('')}</svg>`).join('')+'</div>'
}
function chart(points){
let a=points.filter(t=>Number.isFinite(t[1]));
if(a.length<2)return '';
let lo=Infinity,hi=-Infinity;for(let [,v] of a){lo=Math.min(lo,v);hi=Math.max(hi,v)}
let d='',pen=false;
for(let [x,y] of points){if(!Number.isFinite(y)){pen=false;continue}
d+=(pen?'L':'M')+(x*100).toFixed(2)+' '+(hi===lo?17:30-26*(y-lo)/(hi-lo)).toFixed(2);pen=true}
return '<svg class="chart" viewBox="0 0 100 35" preserveAspectRatio="none" aria-label="24 hour history"><path d="'+d+'" stroke="#fff" stroke-width="1.6" stroke-linejoin="round" fill="none"/></svg>'
}
function tile(i,state,mode='lift',title='',reading='',still=false,opt={}){
let family=catalog[i][2],off=/^(off|idle|offline|unavailable|unknown|closed|docked|standby|paused|empty|lights off|parked|disarmed|privacy|away|inactive)$/i.test(state),tone=off?'192,197,210':/^(alert|error|alarm|smoke|critical|leak|tripped|jammed|poor|denied|filter alert|low ink)$/i.test(state)?'255,111,105':/cool|cold|rain/i.test(state)||family==='water'?'122,196,255':family==='fan'||family==='grid'||family==='battery'||family==='plug'?'108,235,213':'255,183,95';
let svg=art(i,state,mode==='flat');
if(still||window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)svg=svg.replace(/<animate[^>]*\/>/g,'');
return '<article class="'+(['lift','inset','flat'].includes(mode)?mode:'lift')+(off?' off':'')+(still?' still':'')+'" style="--tone:'+tone+'">'+svg+(!off&&opt.wave?waves():'')+(!off&&['lamp','lighting','ac'].includes(family)?'<div class="beam"></div>':'')+(!off&&i===19?'<div class="sky"></div>':'')+(opt.level?'<em>'+esc(opt.level)+'</em>':'')+(opt.tags?'<div class="pills">'+opt.tags.map(t=>'<span>'+esc(t)+'</span>').join('')+'</div>':'')+'<b>'+esc(title||catalog[i][0])+'</b><small>'+esc(reading||state)+'</small>'+(opt.history?'<span class="history">'+(opt.points?.length>1?'24 h':'No history')+'</span>'+chart(opt.points||[]):'')+'</article>'
}
function resolve(i,value,cfg={}){
const raw=String(value??'unavailable'),key=raw.toLowerCase().replaceAll('_',' '),states=catalog[i][1];
if(['unknown','unavailable',''].includes(key))return 'Unavailable';
if(Object.hasOwn(cfg.states||{},raw))return cfg.states[raw];
if(raw.trim()==='')return 'Unavailable';
const alias={cool:'Cooling',heat:'Heating',fan_only:'Fan',playing:'Playing',locked:'Locked',unlocked:'Unlocked'};
if(alias[raw])return alias[raw];
const exact=states.find(s=>s.toLowerCase()===key);
if(key==='on'&&cfg.active)return cfg.active;
if(key==='off'&&cfg.idle)return cfg.idle;
if(exact)return exact;
if(Number.isFinite(Number(raw))&&!cfg.active&&['meter','sensor','keypad','station'].includes(catalog[i][2]))return 'Live';
if(Number.isFinite(Number(raw)))return Number(raw)>Number(cfg.threshold??0)?(cfg.active||states.find(s=>s==='On')||states[0]):(cfg.idle||'Idle');
return key==='on'?(cfg.active||states.find(t=>!['Off','Idle'].includes(t))||'On'):key==='off'?(cfg.idle||'Off'):'Unknown';
}
function detect(entity=''){
const groups=[[/solar.*(power|yield)|pv_power/,15],[/grid.*voltage/,307],[/inverter/,191],[/battery/,181],[/temperature/,178],[/humidity/,175],[/plug|tapo/,63],[/wash/,0],[/coffee/,3],[/light\./,26],[/fan\./,11],[/cover\./,268],[/media_player\./,4],[/climate\./,1],[/lock\./,158],[/switch\./,70],[/camera\./,154]];
return groups.find(([re])=>re.test(entity))?.[1]??185
}
class Editor extends HTMLElement{
set hass(h){this.h=h;if(!this.firstChild&&this.k)this.draw()}
setConfig(k){this.k=k;this.draw()}
draw(){
if(!this.h)return;
this.replaceChildren();
const items={entity:Object.keys(this.h.states).sort(),icon:['auto',...catalog.map(x=>slug(x[0])).sort()],style:['lift','inset','flat'],name:null,wave:true,history:true,still:true};
for(const [name,list] of Object.entries(items)){
let label=document.createElement('label'),field=document.createElement(Array.isArray(list)?'select':'input');
label.style.cssText='display:flex;align-items:center;justify-content:space-between;margin:12px 0';label.textContent=name;
field.style.cssText='max-width:68%;padding:7px;color:var(--primary-text-color);background:var(--card-background-color)';
if(Array.isArray(list)){for(let v of list)field.add(new Option(v,v));field.value=this.k[name]||list[0]}
else if(list===true){field.type='checkbox';field.checked=!!this.k[name]}else field.value=this.k[name]||'';
field.onchange=()=>{this.k={...this.k,[name]:list===true?field.checked:field.value};this.dispatchEvent(new CustomEvent('config-changed',{detail:{config:this.k},bubbles:true,composed:true}))};
label.append(field);this.append(label)
}
}
}
class VenuGlass extends HTMLElement{
static getConfigElement(){return document.createElement('venu-glass-editor')}
static getStubConfig(h){return {entity:Object.keys(h.states).find(n=>n.startsWith('sensor.'))||'sensor.example',icon:'auto'}}
constructor(){super();this.attachShadow({mode:'open'});this.generation=0}
setConfig(config){
this.i=catalog.findIndex(x=>slug(x[0])===config.icon);
if(!config.icon||config.icon==='auto')this.i=detect(config.entity);
if(this.i<0||!/^([a-z0-9_]+)\.([a-z0-9_]+)$/.test(config.entity))throw Error('Supply a valid icon slug and entity');
this.cfg=config;this.generation++;this.points=[];this.last=null;this.refreshAt=0;this.pending=false;if(this.h)this.update()
}
connectedCallback(){this.timer=setInterval(()=>this.update(),60000);this.update()}
disconnectedCallback(){clearInterval(this.timer);this.generation++;this.pending=false;this.refreshAt=0}
set hass(h){this.h=h;this.update()}
update(){
let k=this.cfg,h=this.h;if(!k||!h||!this.isConnected)return;
let e=h.states[k.entity],v=e?.state??'unavailable',unit=e?.attributes?.unit_of_measurement||'',label=k.name||e?.attributes?.friendly_name,level=e?.attributes?.brightness!=null&&v==='on'?Math.round(e.attributes.brightness*100/255)+'%':e?.attributes?.percentage!=null&&v==='on'?e.attributes.percentage+'%':'',signature=JSON.stringify([v,unit,label,level]);
if(k.history===true&&!this.pending&&Date.now()>=this.refreshAt&&e)this.history(h,k.entity);
if(this.last===signature)return;
this.last=signature;
let state=resolve(this.i,v,k),reading=v+(unit?' '+unit:'');
this.shadowRoot.innerHTML='<style>'+css+':host{display:block;padding-top:32px}</style>'+tile(this.i,state,k.style,label,reading,k.still,{level:k.history?null:level,wave:k.wave===true,history:k.history===true,points:this.points})
}
async history(h,entity){
let token=this.generation,start=Date.now()-86400000;this.pending=true;this.refreshAt=Date.now()+300000;
try{
const data=await h.callApi('GET','history/period/'+new Date(start).toISOString()+'?filter_entity_id='+encodeURIComponent(entity)+'&minimal_response&no_attributes');
if(token!==this.generation)return;
let list=(data[0]||[]).map(r=>[Math.max(0,Math.min(1,(Date.parse(r.last_changed)-start)/86400000)),/^(?:unknown|unavailable|\s*)$/.test(r.state)?null:Number(r.state)]).filter(a=>Number.isFinite(a[0]));
this.points=[];
const step=Math.max(1,Math.ceil(list.length/144));
for(let j=0;j<list.length;j+=step){let part=list.slice(j,j+step),gap=part.find(x=>!Number.isFinite(x[1]));this.points.push(gap||part[part.length-1])}
if(!this.points.some(x=>Number.isFinite(x[1])))this.points=[];if(this.points.length)this.points.push([1,this.points.at(-1)[1]]);
}catch{if(token===this.generation)this.points=[]}
finally{if(token===this.generation){this.pending=false;this.last=null;this.update()}}
}
getCardSize(){return 3}
}
if(!customElements.get('venu-glass'))customElements.define('venu-glass',VenuGlass);
if(!customElements.get('venu-glass-editor'))customElements.define('venu-glass-editor',Editor);
window.customCards=window.customCards||[];
if(!window.customCards.some(x=>x.type==='venu-glass'))window.customCards.push({type:'venu-glass',name:'Venu Glass',description:'Read-only animated tile with optional 24-hour history'});
class VenuHome extends HTMLElement{
constructor(){super();this.attachShadow({mode:'open'});this.page='Home';this.panels=new Map()}
static getStubConfig(){return {style:'lift'}}
setConfig(k){this.cfg=k;this.previous=null;this.panels.clear();if(this.h)this.hass=this.h}
set hass(h){
this.h=h;if(!this.cfg)return;
const k=this.cfg,source=k.entities?.length?k.entities:Object.keys(h.states).filter(id=>/^(light|fan|climate|media_player|cover|lock)\./.test(id)||/^sensor\..*(solar_power|grid_voltage|current_consumption|gpu_temperature)$/.test(id));
let items=source.map(opt=>typeof opt==='string'?{entity:opt}:opt).filter(o=>typeof o.entity==='string');
const enabled=id=>['on','playing','cool','heat','dry','fan_only','auto','heat_cool'].includes(h.states[id]?.state);
const area=id=>{let entry=h.entities?.[id];return h.areas?.[entry?.area_id||h.devices?.[entry?.device_id]?.area_id]?.name||'Other'};
let visible=items.filter(({entity:id})=>this.page==='On Now'?enabled(id):this.page==='Climate'?/^(climate|fan)\./.test(id):this.page==='Energy'?/^sensor\./.test(id):this.page==='Shades'?id.startsWith('cover.'):this.page==='Media'?id.startsWith('media_player.'):true);
const signature=JSON.stringify([this.page,visible.map(o=>[o.entity,area(o.entity)])]);
if(signature!==this.previous){
this.previous=signature;this.panels.clear();this.shadowRoot.innerHTML='<style>:host{display:block}main{padding:18px;border-radius:24px;color:white;background:radial-gradient(ellipse at bottom right,#123552,transparent 70%),linear-gradient(135deg,#2b213f,#0d101c 55%);font:15px system-ui}nav{display:flex;gap:12px;flex-wrap:wrap}button{padding:9px 0;background:none;border:0;color:#c1bed0;cursor:pointer;font:inherit}button[aria-pressed=true]{border-bottom:2px solid white;color:white}section{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(44%,195px),1fr));gap:13px}h2{font-size:19px;margin:18px 0 10px}</style><main><nav></nav></main>';
let main=this.shadowRoot.querySelector('main'),nav=main.querySelector('nav');
for(let page of ['Home','Rooms','Climate','On Now','Energy','Shades','Media']){
let button=document.createElement('button');button.textContent=page;button.setAttribute('aria-pressed',this.page===page);button.onclick=()=>{this.page=page;this.hass=this.h};nav.append(button)}
let sections=new Map();
for(let o of visible){
let group=this.page==='Rooms'?area(o.entity):this.page==='Home'?'Favorites':this.page;
if(!sections.has(group)){let title=document.createElement('h2'),section=document.createElement('section');title.textContent=group;main.append(title,section);sections.set(group,section)}
let card=document.createElement('venu-glass');card.setConfig({style:k.style,still:k.still,...o});sections.get(group).append(card);this.panels.set(card,o.entity)
}
if(!visible.length){let hint=document.createElement('p');hint.textContent='No matching devices';main.append(hint)}
}
for(let card of this.panels.keys())card.hass=h
}
getCardSize(){return 8}
}
if(!customElements.get('venu-home'))customElements.define('venu-home',VenuHome);
if(!window.customCards.some(x=>x.type==='venu-home'))window.customCards.push({type:'venu-home',name:'Venu Home',description:'Automatic read-only dashboard with room groups and energy readings'});
window.VenuGlassKit={catalog,art,tile,css,resolve,slug,detect};
})();
