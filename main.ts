input.onButtonEvent(Button.A, input.buttonEventClick(), function () {
    basic.showIcon(IconNames.Asleep)
})
input.onGesture(Gesture.Shake, function () {
    basic.showIcon(IconNames.Sad)
})
input.onPinTouchEvent(TouchPin.P0, input.buttonEventDown(), function () {
    basic.showIcon(IconNames.Happy)
})
basic.forever(function () {
    if (input.lightLevel() > 244) {
        basic.showIcon(IconNames.Sad)
        music.play(music.stringPlayable("G F G A - F E D ", 120), music.PlaybackMode.UntilDone)
    }
})
basic.forever(function () {
    let hunger = 0
    if (input.buttonIsPressed(Button.A)) {
    	
    }
    if (input.buttonIsPressed(Button.B)) {
    	
    }
    if (hunger >= 0) {
        basic.showIcon(IconNames.Happy)
    } else {
        basic.showIcon(IconNames.Sad)
    }
})
basic.forever(function () {
    if (input.buttonIsPressed(Button.A)) {
        basic.showIcon(IconNames.Sad)
        music.play(music.stringPlayable("G F G A - F E D ", 120), music.PlaybackMode.UntilDone)
    }
})
basic.forever(function () {
    if (input.buttonIsPressed(Button.A)) {
        basic.showIcon(IconNames.Sad)
        music.play(music.stringPlayable("G F G A - F E D ", 120), music.PlaybackMode.UntilDone)
    } else {
        basic.showIcon(IconNames.Asleep)
    }
})
