const fruits = ["bananas", "orange", "Apple","Mango"]
const numbers = [1, 2, 3, 4, 32, 45 ,79]

//for loop - takrorlash operatori

for (a of fruits){
    console.log(a);
    
}
for (key of numbers) {
    if (key % 2==1) {
        console.log(key, "toq son");
        
    } else {
        console.log(key,"juft son");
        
    }
}