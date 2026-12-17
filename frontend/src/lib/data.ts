export type Product = { id: number; name: string; category: string; description: string; price: number; capacity: string; imageUrl: string; features: string[] };
export const products: Product[] = [
 { id:1, name:"Aura RO Water Purifier", category:"Domestic", description:"A compact reverse-osmosis purifier for everyday home use.", price:12999, capacity:"12 L storage", imageUrl:"https://cdn11.bigcommerce.com/s-aeqdk5jomj/content/images/what-is-reverse-osmosis-for-industrial-commercial-ro-systems.jpg", features:["Multi-stage filtration","Compact design","Easy filter access"] },
 { id:2, name:"Pure UV Water Purifier", category:"Domestic", description:"UV purification designed for suitable treated water sources.", price:10999, capacity:"8 L storage", imageUrl:"https://www.aqualitek.com/upload/img/GY729933660850/3000-3-69f9bf0b63563.jpg", features:["UV treatment","Wall-mount option","Low-maintenance design"] },
 { id:3, name:"UF Gravity Purifier", category:"Domestic", description:"A practical non-electric option for appropriate water conditions.", price:4999, capacity:"10 L capacity", imageUrl:"https://cpimg.tistatic.com/02667850/b/5/Commercial-RO-Plant.jpg", features:["No electricity required","Easy to use","Compact footprint"] },
 { id:4, name:"Commercial RO System", category:"Commercial", description:"Commercial water treatment equipment configured to site requirements.", price:45999, capacity:"Custom LPH", imageUrl:"https://cpimg.tistatic.com/7165827/b/4/commercial-ro-water-plant-in-uttar-pradesh.jpg", features:["Configurable capacity","Service support","Site assessment"] },
 { id:5, name:"Industrial RO Plant", category:"Industrial", description:"Industrial reverse-osmosis solutions engineered for project needs.", price:0, capacity:"Custom LPH", imageUrl:"https://faimport.com.br/images/arquivos_imagens/planta%20osmose%20duplo%20passo.jpg", features:["Project-based design","Pre-treatment options","Commissioning support"] },
 { id:6, name:"Water Softener System", category:"Industrial", description:"Water-softening systems designed for hardness reduction applications.", price:0, capacity:"Custom flow rate", imageUrl:"https://cdn.shopify.com/s/files/1/0563/9435/0701/files/51729689968-07-ami-k-788f-ro-system.jpg", features:["Resin-based options","Multiple capacities","Maintenance support"] }
];
export const services = [
 ["Installation","Professional installation and commissioning for selected systems."],
 ["Maintenance","Scheduled inspection and preventive maintenance support."],
 ["Filter Replacement","Replacement of compatible filters and consumables."],
 ["RO Repair","Troubleshooting and repair assistance."],
 ["AMC Services","Annual maintenance plans based on system and usage."],
 ["Water Testing","Water quality assessment to help select suitable treatment."]
];
export const industries = ["Residential Buildings","Hospitals & Clinics","Hotels & Restaurants","Schools & Colleges","Factories","Offices","Manufacturing","Commercial Spaces"];
export const posts = [
 ["How to Choose a Water Purifier","Understand your water source, quality report, daily usage and maintenance needs."],
 ["RO, UV and UF Explained","Learn the differences between common purification technologies and where they may be suitable."],
 ["Water Purifier Maintenance Tips","Simple maintenance habits that help keep your system working as intended."]
];
