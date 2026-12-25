// Written for this game. The narrator is invented and never named.
export const INTRO = ['The truck made it as far as the washout. After that it was on foot, and it was mostly at night.', 'It is government land. Nobody gave you leave to build here, so you built small. Ten feet by ten. No road, no light you can see from the ridge.', 'That was a few years back. The bills quit coming because they could not find you. So did everything else.', 'Now there is the cabin, and the lake, and a black and white dog named Tick who thinks this was all his idea.'];
export const HUNTER = { title: 'A coffee can on the chopping block', body: 'Inside: a roll of bandage, some shotgun-shell matches, coffee, and a small video camera wrapped in a clean sock. There is a note.\n\n“Cut your trail looking for an elk I hit. Did not mean to find you. I will not tell anybody.\n\nA friend of mine makes films. He says if a man lived out here alone he would want to hear about it from the man. Just talk to it. It does not talk back.\n\nThat is a fine dog.”' };
export const DIARY = {
  day: [
    [['Spring'], 'Snow is pulling back from the south side of everything. You can hear water moving again under the ice. I forget every year that it does that. I forget every year that I made it.'],
    [['Spring'], 'Found the first green thing by the creek this morning. I ate it. That is about how my springs go.'],
    [['Summer'], 'Warm enough tonight to leave the door open. You would think a man would be easy in his mind on a night like this. Mostly I sit here and count wood.'],
    [['Summer'], 'People figure the hard part is winter. Winter you know what to do. It is the long evenings you have to look out for.'],
    [['Autumn'], 'The aspens went yellow all at once, like somebody told them. I stood there with my bucket like a fool until the water got cold on my hands.'],
    [['Autumn'], 'Geese going over. They have the right idea. I have two hands, one axe and maybe six weeks.'],
    [['Winter'], 'It quit snowing around noon and the whole place went quiet. Not peaceful quiet. The kind that leans on you.'],
    [['Winter'], 'Nineteen below by my best guess. Slept in everything I own. Tick slept on top of that.'],
    [null, 'I had a whole speech worked out this morning, splitting wood. It was pretty good. Now there is a little red light on and I have got nothing.'],
    [null, 'Hands are bad today. Cracked right open. I am not complaining, I am just reporting.'],
    [null, 'I said good morning out loud today and it startled me. Had to think how long it had been.'],
    [null, 'Work is a mercy. You carry the water and you are just a man carrying water.']],
  tick: [
    'He heard it before I did, whatever it was. He always does. I have quit arguing with him about it.',
    'I got him off a fellow who said he was no good for anything. I said well, that makes two of us.',
    'I talk to him. I know how that sounds. But he looks at you while you do it, which is more than I can say for most.',
    'If I am honest he is the reason I get up and light the stove. He would not say anything if I did not. He would just look at it, and then at me.',
    'Chased a rabbit clear around the lake and came back with nothing, happy as a king. There is something in that.',
    'He got into the jerky. I told him he was fired. He is asleep on my foot right now, so I guess we worked it out.'],
  them: [
    'There are people I should have called. You put it off a week, and then it is a year, and then calling is a bigger thing than not calling.',
    'I was not easy to live with. I would say that to their faces now. It has taken me about this long to be able to say it to a camera.',
    'You lose a house and a business and you think that is the bottom. That is just furniture. It is who quits saying your name.',
    'I dreamed we were all at a table. Nothing happened in it. Somebody passed the bread. I woke up and could not breathe right for a while.',
    'I do not want anybody feeling sorry for me. I want somebody to know I was here, is all. That I did it right, some days.',
    'If you are watching this then I guess it got to you. I kept your picture dry. I want you to know that.'] };
export const LETTERS = [
  [1, 'I do not know that I will send this. There is no mailbox for forty miles, so that settles that. I just want to get the words lined up in case I ever need them.'],
  [3, 'I built the place myself. You would laugh. The door sticks and I have to duck. But it is warm, and I know where every single log came from.'],
  [6, 'I keep thinking about the last thing I said to you. I had it wrong. I have had a lot of quiet to go over it in, and I had it wrong.'],
  [9, 'There is a dog now. His name is Tick, because he will not let go of a person. You would like him better than you like me, and I would not blame you.'],
  [13, 'Winter is coming and I am ready for it, or as ready as you get. If you ever wondered whether I could stick with a thing, I am sticking with this one.'],
  [17, 'I am still here. That is the letter. I am still here, and I think about you every day, and the ice is going out on the lake.']];
export const ENDING = ['The road out is clear as far as the washout. There is a mailbox at the county line, if it is still standing.', 'You wrote six letters this year. You could walk them out. It is two days there and two days back, and Tick knows the way home.'];
export const CHAPTERS = [
  { t: 'First things', d: 'Get through today.', g: [['drink', 'Drink clean water'], ['stove', 'Light the stove'], ['pet', 'Say hello to Tick'], ['feed', 'Feed Tick'], ['chop', 'Split firewood at the chopping block']] },
  { t: 'Stay ahead of it', d: 'You do not get behind out here and then catch up.', g: [['fishd', 'Catch a fish'], ['trapd', 'Trap a hare, or fish in a basket'], ['bow', 'Make a bow and arrows'], ['meat', 'Cook something you caught'], ['pile20', 'Stack 20 firewood on the porch'], ['hunter', 'See who has been in the yard']] },
  { t: 'Before the snow', d: 'Everything you do now, you will be glad of in January.', g: [['camera', 'Talk to the camera'], ['deer', 'Bring down a deer'], ['stew', 'Eat a hot stew or chowder'], ['jerky6', 'Put away 6 dried meat'], ['coat', 'Sew a fur coat'], ['pile50', 'Stack 50 firewood on the porch']] },
  { t: 'The brutal months', d: 'Keep the stove lit. Keep the dog fed. Keep talking.', g: [['winter', 'See winter come in'], ['midwinter', 'Reach the middle of winter'], ['letters3', 'Write three letters']] },
  { t: 'Breakup', d: 'Ice does not go out quietly.', g: [['spring', 'See the ice go out'], ['mail', 'Decide about the letters']] }];
export const DREAD = ['You have not heard a voice today, and you notice.', 'You set out two cups. You put one back.', 'The clock you do not own is very loud.', 'You catch yourself listening for a car.'];
export const TICKLINES = ['Tick leans his whole weight on your leg.', 'Tick sighs like he has been working all day.', 'Tick puts his nose under your hand until you do it again.', 'Tick thumps his tail on the ground twice. That is all you are getting.', 'Tick checks your pockets, then forgives you.'];
