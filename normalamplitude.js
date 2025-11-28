// // --- Create Audio Graph --- //
// const audioCtx = Tone.getContext().rawContext;

// // PolySynth
// const synth = new Tone.PolySynth().toDestination();

// // Add a master gain node to control loudness
// const masterGain = new Tone.Gain(1).toDestination();
// synth.disconnect();
// synth.connect(masterGain);

// // Track active voices
// let activeVoices = new Set();

// // Function to update gain based on how many voices are active
// function updatePolyGain() {
//   const count = activeVoices.size || 1;
//   masterGain.gain.rampTo(1 / count, 0.02); // smooth transition
// }

// // Override triggerAttack + triggerRelease to track active voices
// const originalAttack = synth.triggerAttack.bind(synth);
// synth.triggerAttack = (note, time, velocity) => {
//   activeVoices.add(note);
//   updatePolyGain();
//   return originalAttack(note, time, velocity);
// };

// const originalRelease = synth.triggerRelease.bind(synth);
// synth.triggerRelease = (note, time) => {
//   activeVoices.delete(note);
//   updatePolyGain();
//   return originalRelease(note, time);
// };

// // ---------------- START MIDI DECODER ---------------- //
// const midi = await Midi.fromUrl("BtM All + Beat.mid");
// console.log(midi);
// console.log(midi.tracks);
// //the file name decoded from the first track
// const name = midi.name;
// //get the tracks
// document.querySelector("#start").onclick = () => {
//   midi.tracks.forEach((track) => {
//     //tracks have notes and controlChanges
//     const now = Tone.now();
//     //notes are an array
//     const notes = track.notes;
//     notes.forEach((note) => {
//       console.log([note.midi, note.time, note.duration, note.name]);
//       synth.triggerAttackRelease(note.name, note.duration, now + note.time);
//     });

//     //the control changes are an object
//     //the keys are the CC number
//     // track.controlChanges[64];
//     //they are also aliased to the CC number's common name (if it has one)
//     // track.controlChanges.sustain.forEach((cc) => {
//     //   // cc.ticks, cc.value, cc.time
//     // });

//     //the track also has a channel and instrument
//     //track.instrument.name
//   });
// };
// // ---------------- END MIDI DECODER ---------------- //
