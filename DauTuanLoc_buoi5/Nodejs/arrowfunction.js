const hello=(name,message)=>{
    console.log("Chào " +name+", bạn thật "+ message);
}
hello ('Tuan Loc','Happy New Year');


const areas=(width,length)=>{
    let area = width * length;
    return area;
}
let dai = 5;
let rong = 6;
let dienTich = areas(dai,rong);
console.log(dienTich);
