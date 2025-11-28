const synth = new Tone.PolySynth().toDestination();

//----------------START MIDI DECODER------------------
const midi = await Midi.fromUrl("BtM Arp.mid");
console.log(midi);
console.log(midi.tracks);
//the file name decoded from the first track
const name = midi.name;
//get the tracks
document.querySelector("#start").onclick = () => {
  midi.tracks.forEach((track) => {
    //tracks have notes and controlChanges
    const now = Tone.now();
    //notes are an array
    const notes = track.notes;
    notes.forEach((note) => {
      console.log([note.midi, note.time, note.duration, note.name]);
      synth.triggerAttackRelease(note.name, note.duration, now + note.time);
    });

    //the control changes are an object
    //the keys are the CC number
    // track.controlChanges[64];
    //they are also aliased to the CC number's common name (if it has one)
    // track.controlChanges.sustain.forEach((cc) => {
    //   // cc.ticks, cc.value, cc.time
    // });

    //the track also has a channel and instrument
    //track.instrument.name
  });
};

//----------------END MIDI DECODER------------------
const audioCtx = new AudioContext();
const gain = new GainNode(audioCtx);
//read the decoded information
//play back the decoded midi sequence
//
