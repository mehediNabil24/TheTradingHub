// const customerUrls = {
//   TH25002: 'https://fintechdashboardstorage.blob.core.windows.net/datafiles/TH25002.json',
//   TH25005: 'https://fintechdashboardstorage.blob.core.windows.net/datafiles/TH25005.json',
//   TH25010: 'https://fintechdashboardstorage.blob.core.windows.net/datafiles/TH25010.json',
//   TH25014: 'https://fintechdashboardstorage.blob.core.windows.net/datafiles/TH25014.json',
//   TH25015: 'https://fintechdashboardstorage.blob.core.windows.net/datafiles/TH25015.json',
//   TH25018: 'https://fintechdashboardstorage.blob.core.windows.net/datafiles/TH25018.json',
//   TH25020: 'https://fintechdashboardstorage.blob.core.windows.net/datafiles/TH25020.json',
//   TH25021: 'https://fintechdashboardstorage.blob.core.windows.net/datafiles/TH25021.json',
//   TH25027: 'https://fintechdashboardstorage.blob.core.windows.net/datafiles/TH25027.json',
//   TH25028: 'https://fintechdashboardstorage.blob.core.windows.net/datafiles/TH25028.json',
//   TH25042: 'https://fintechdashboardstorage.blob.core.windows.net/datafiles/TH25042.json',
//   TH25047: 'https://fintechdashboardstorage.blob.core.windows.net/datafiles/TH25047.json',
//   TH25056: 'https://fintechdashboardstorage.blob.core.windows.net/datafiles/TH25056.json',
//   TH25058: 'https://fintechdashboardstorage.blob.core.windows.net/datafiles/TH25058.json',
//   TH25059: 'https://fintechdashboardstorage.blob.core.windows.net/datafiles/TH25059.json',
//   TH25061: 'https://fintechdashboardstorage.blob.core.windows.net/datafiles/TH25061.json',
//   TH25062: 'https://fintechdashboardstorage.blob.core.windows.net/datafiles/TH25062.json',
//   TH25063: 'https://fintechdashboardstorage.blob.core.windows.net/datafiles/TH25063.json',
//   THMGMT1: 'https://fintechdashboardstorage.blob.core.windows.net/datafiles/THMGMT1.json',
//   THMGMT2: 'https://fintechdashboardstorage.blob.core.windows.net/datafiles/THMGMT2.json',
//   THMGMT4: 'https://fintechdashboardstorage.blob.core.windows.net/datafiles/THMGMT4.json',
//   THTEST1: 'https://fintechdashboardstorage.blob.core.windows.net/datafiles/THTEST1.json'
// }

// // object some ruls for work 

// // *** 1. dot notation vlaue access 
// // *** 2.  bracket notation vlaue access
// // *** 3.  In mehthod diye check value asche ki na 
// // *** 4.  HasOwnProperty diye check value asche ki na
// // *** 5.  Object.keys() diye check value asche ki na
// // *** 6.  Object.values() diye check value asche ki na
// // *** 7.  Object.entries() diye check value asche ki na

// console.log(customerUrls.TH25002 ,'checking dot notetion data geting =========>'); // static    valu access directly dot notation
// console.log(customerUrls['TH25005'],'checking bracket notetion data geting =========>'); // dynamic from object value access directly bracket notation
// console.log('TH25010' in customerUrls , 'checking in  method data geting =========>'); // check value asche ki na in method // Boolean return kore 
// console.log(customerUrls.hasOwnProperty('TH25014'), 'checking hasOwnProperty method data geting =========>'); // check value asche ki na hasOwnProperty method // Boolean return kore
// console.log(Object.keys(customerUrls).includes('TH25015'), 'checking Object.keys() method data geting =========>'); // check value asche ki na Object.keys() method  // Boolean return kore
// console.log(Object.values(customerUrls).includes('https://fintechdashboardstorage.blob.core.windows.net/datafiles/TH25018.json'),'checking Object.values() method data geting =========>'); // check value asche ki na Object.values() method // Boolean return kore

// console.log(Object.entries(customerUrls).some(([key, value]) => key === 'TH25020' && value === 'https://fintechdashboardstorage.blob.core.windows.net/datafiles/TH25020.json'),'checking Object.entries() method data geting =========>'); // check value asche ki na Object.entries() method 


// const userId = "TH25002";
// const customerNumber = 234234;


// for( let value in customerUrls){
//   console.log(value);
//   console.log(customerUrls[value]);
// }


// const fakeObject = {
//    layer1_1: 23,
//    layer1_2: 234,
//    layer1_3: {
//       layer2_1: 234,
//       layer2_2: 234,
//       layer2_3: {
//          layer3_1: 234,
//          layer3_2: 234,
//          layer3_3: null,
//          layer3_3:{
//             layer4_1: 234,
//             layer4_2: 234,
//             layer4_3: 234,
//             layer4_4: 234,
//             layer4_5: {
//                layer5_1: 234,
//                layer5_2: 234,
//                layer5_3: null,
//                layer5_4: {
//                   layer6_1: 234,
//                   layer6_2: 234,
//                   layer6_3: 234,
//                   layer6_4: 234,
//                   layer6_5: null,
//                   layer6_6: {
//                      layer7_1: 234,
//                      layer7_2: 234,
//                      layer7_3: 234,
//                      layer7_4: 234
//                   }
//                }
//             },
//             layer4_6: {
//                layer5_1: 234,
//                layer5_2: 234,
//                layer5_4: {
//                   layer6_1: 234,
//                   layer6_2: 234,
//                   layer6_3: 234,
//                   layer6_4: 234,
//                   layer6_5: null,
//                   layer6_6: {
//                      layer7_1: 234,
//                      layer7_2: 234,
//                      layer7_3: 234,
//                      layer7_4: 234
//                   }
//                }
//             }
//          }
//       }
//    }
// }

// /**
//  * 1. first condtion is if you have to geting null value inside the object should be one step left up 
//  * 
//  */

// const myObject = {
//       data1_1: 23,
//       data1_2: 234,
//       data1_3: {
//         data2_1: 23,
//         data2_2: 234,
//         data2_3: null
//       }
// }


// function makingNewObject(fakeObject){
//   return value;
// }

// const newObject = makingNewObject(myObject);  // store in this variable 
//                                               /**
//                                                * How Stack work here 
//                                                * return null how stack value store in varialbe 
//                                                * next itraction stack   > return {}  how look like this 
//                                                * next line how bascially beheave the stack value ?? 
//                                                * i need to know how stack work please let me know ??
//                                                */
// console.log(newObject,'checking new object here =============>');


console.log("asdfsad asdfasdf asdfasdf asdfsadf ".trim());