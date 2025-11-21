input.onButtonPressed(Button.A, function () {
    basic.showString("-")
    a += 1
    basic.pause(44)
    a += -1
    basic.clearScreen()
})
input.onButtonPressed(Button.AB, function () {
    basic.showIcon(IconNames.Square)
    ab += 1
    basic.pause(44)
    ab += -1
    basic.clearScreen()
})
radio.onReceivedString(function (receivedString) {
    if ("-" == receivedString) {
        basic.showString(receivedString)
        basic.pause(100)
        basic.clearScreen()
    } else if ("." == receivedString) {
        basic.showLeds(`
            . . . . .
            . . . . .
            . . # . .
            . . . . .
            . . . . .
            `)
        basic.pause(100)
        basic.clearScreen()
    } else if (" " == receivedString) {
        basic.showLeds(`
            # # # # #
            # . . . #
            # . . . #
            # . . . #
            # # # # #
            `)
        basic.pause(100)
        basic.clearScreen()
    } else {
        basic.clearScreen()
    }
})
input.onButtonPressed(Button.B, function () {
    basic.showLeds(`
        . . . . .
        . . . . .
        . . # . .
        . . . . .
        . . . . .
        `)
    b += 1
    basic.pause(44)
    b += -1
    basic.clearScreen()
})
let a = 0
let b = 0
let ab = 0
basic.forever(function () {
    if (a == 1) {
        radio.sendString("-")
    } else if (b == 1) {
        radio.sendString(".")
    } else if (ab == 1) {
        radio.sendString(" ")
    } else {
        basic.clearScreen()
    }
})
