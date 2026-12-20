let player1 = {
    hP: 300,
    dmg: 50,
    acc: 0.6
}
let player2 = {
    hP: 500,
    dmg: 25,
    acc: 0.5
}

    function canHit(acc){
            return Math.random() <= acc;
    }

    function applyDamage(target, damage){
        target.hP = target.hP - damage
    }

        while(player1.hP > 0 && player2.hP > 0){
            if(canHit(player1.acc)){
                applyDamage(player2.hP, player1.dmg)
                console.log("ass beaten by " , player1.dmg , " DMG. HP remaining :" , player2.hP , "")
            }{
                if(canHit(player2.acc)){
                applyDamage(player1.hP, player2.dmg)
                console.log("ass beaten by " , player2.dmg , " DMG. HP remaining :" , player1.hP , "")
            }
        }}
    if(player1.hP <= 0){
        console.log("Player Two got its ass beaten. With " , player1.hP , " HP remaining for Player One")
    } else{
        console.log("Player One got its ass beaten. With " , player2.hP , " HP remaining for Player Two")
    }