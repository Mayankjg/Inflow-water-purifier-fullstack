export type Product = { id: number; name: string; category: string; description: string; price: number; capacity: string; imageUrl: string; features: string[] };
export const products: Product[] = [
 { id:1, name:"Aura RO Water Purifier", category:"Domestic", description:"A compact reverse-osmosis purifier for everyday home use.", price:12999, capacity:"12 L storage", imageUrl:"https://images.unsplash.com/photo-1624948465027-6f9b510a6e5e?auto=format&fit=crop&w=900&q=85", features:["Multi-stage filtration","Compact design","Easy filter access"] },
 { id:2, name:"Pure UV Water Purifier", category:"Domestic", description:"UV purification designed for suitable treated water sources.", price:10999, capacity:"8 L storage", imageUrl:"https://images.unsplash.com/photo-1564419320461-6870880221ad?auto=format&fit=crop&w=900&q=85", features:["UV treatment","Wall-mount option","Low-maintenance design"] },
 { id:3, name:"UF Gravity Purifier", category:"Domestic", description:"A practical non-electric option for appropriate water conditions.", price:4999, capacity:"10 L capacity", imageUrl:"https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=900&q=85", features:["No electricity required","Easy to use","Compact footprint"] },
 { id:4, name:"Commercial RO System", category:"Commercial", description:"Commercial water treatment equipment configured to site requirements.", price:45999, capacity:"Custom LPH", imageUrl:"https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=900&q=85", features:["Configurable capacity","Service support","Site assessment"] },
 { id:5, name:"Industrial RO Plant", category:"Industrial", description:"Industrial reverse-osmosis solutions engineered for project needs.", price:0, capacity:"Custom LPH", imageUrl:"https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=900&q=85", features:["Project-based design","Pre-treatment options","Commissioning support"] },
 { id:6, name:"Water Softener System", category:"Industrial", description:"Water-softening systems designed for hardness reduction applications.", price:0, capacity:"Custom flow rate", imageUrl:"https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=900&q=85", features:["Resin-based options","Multiple capacities","Maintenance support"] }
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
