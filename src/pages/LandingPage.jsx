import Player from '../components/Player.jsx';
import TimerChallenger from '../components/TimerChallenger.jsx';
export default function LandingPage(){
     return (
        <><div>
            <header>
                <h1>The    <em>QuickRecall</em> Countdown</h1>
                <p>Read fast. Remember more. Beat the clock.</p>
            </header>
        </div>
          <Player />
          <div id="challenges">
            <TimerChallenger title="The Blitz" target={1} desc="Read fast, remember faster."> </TimerChallenger>
            <TimerChallenger title="Deep Dive" target={3} desc="Every second counts for your score."> </TimerChallenger>
            <TimerChallenger title="Zen Reader" target={5} desc="Train your mind to catch every detail."> </TimerChallenger>
            <TimerChallenger title="Brain Burn" target={10} desc="Master narrative before time runs out."> </TimerChallenger>
            <TimerChallenger title="Story Scout" target={15} desc="A marathon of memory and precision."> </TimerChallenger>
            <TimerChallenger title="Lore Master" target={30} desc="The ultimate test of total retention."> </TimerChallenger>
          </div>
        </>
      );
}