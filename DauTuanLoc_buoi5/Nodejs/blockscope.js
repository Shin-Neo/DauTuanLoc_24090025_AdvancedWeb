let a = 5;
    function ham1(){
        let b = 7;
        console.log(b);
        console.log(a);
    }

    function ham2(){
        let c= 8;
        {
            let c2 = 11;
            console.log(c2);
            console.log(c);
        }
        // console.log(c2); Loi here
    }
    function main(){
        let d = 1;
        console.log(d);
    }
ham1();
ham2();
main();