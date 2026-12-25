let mang=[3,7,2,8,10]
let s = 0
let sc = 0
let sl = 0
for (let i = 0; i < mang.length; i++) {
    s += mang[i]
    if (mang[i] % 2 == 0) {
        sc += mang[i]
    }
    else {
        sl += mang[i]
    }
}
console.log(s)
console.log(sc)
console.log(sl)
