/* The daily proverb: traditional sayings, chosen for the lab. Everyone sees the same one, and it changes at midnight in Jerusalem.
   They come in a shuffled order that uses every proverb once before any returns; then the order is shuffled again. On Thursdays it is always THURSDAY, which does not use one up.
   Adding or removing a line changes the order. Before doing so in the first round, put what has been shown since 1 January 2027 into SHOWN, in order (without Thursdays), so that no day changes and nothing comes back early. */
const SHOWN=["What you see is what you get."];
const THURSDAY='Bring on the night!',PROVERBS=`
Absence makes the heart grow fonder.
Accidents will happen.
Actions speak louder than words.
Adventures are to the adventurous.
Adversity makes strange bedfellows.
After a storm comes a calm.
After dinner rest a while, after supper walk a mile.
After the feast comes the reckoning.
The age of miracles is past.
All cats are grey in the dark.
All good things must come to an end.
All is fish that comes to the net.
All is grist that comes to the mill.
All roads lead to Rome.
All that glitters is not gold.
All things come to those who wait.
All work and no play makes Jack a dull boy.
All’s fair in love and war.
All’s for the best in the best of all possible worlds.
All’s well that ends well.
Another day, another dollar.
Any port in a storm.
Any publicity is good publicity.
Appearances are deceptive.
Appetite comes with eating.
An apple a day keeps the doctor away.
The apple never falls far from the tree.
April showers bring forth May flowers.
An army marches on its stomach.
Art is long and life is short.
As a tree falls, so shall it lie.
As good be an addled egg as an idle bird.
As the day lengthens, so the cold strengthens.
As the twig is bent, so is the tree inclined.
As you bake, so shall you brew.
As you brew, so shall you bake.
As you make your bed, so you must lie upon it.
As you sow, so you reap.
Ask a silly question and you get a silly answer.
Ask no questions and hear no lies.
Attack is the best form of defence.
A bad excuse is better than none.
Bad money drives out good.
Bad news travels fast.
A bad penny always turns up.
Bad things come in threes.
A bad workman blames his tools.
A barking dog never bites.
Be careful what you pray for, you might get it.
Be just before you’re generous.
Be what you would seem to be.
Bear and forbear.
Beauty draws with a single hair.
Beauty is in the eye of the beholder.
Beauty is only skin-deep.
Because a man is born in a stable that does not make him a horse.
Beggars can’t be choosers.
Believe nothing of what you hear, and only half of what you see.
A bellowing cow soon forgets her calf.
The best defense is a good offense.
The best doctors are Dr Diet, Dr Quiet, and Dr Merryman.
The best is the enemy of the good.
The best of friends must part.
The best of men are but men at best.
The best things come in small packages.
The best things in life are free.
The best-laid schemes of mice and men gang aft agley.
Better a dinner of herbs than a stalled ox where hate is.
Better a good cow than a cow of a good kind.
Better are small fish than an empty dish.
Better be envied than pitied.
Better be out of the world than out of the fashion.
Better be safe than sorry.
Better late than never.
Better one house spoiled than two.
The better the day, the better the deed.
Better to have loved and lost, than never to have loved at all.
Better to light one candle than to curse the darkness.
Better to live one day as a tiger than a thousand years as a sheep.
Better to wear out than to rust out.
Between two stools one falls to the ground.
Big fish eat little fish.
Big fleas have little fleas upon their backs to bite them, and little fleas have lesser fleas, and so ad infinitum.
The bigger they are, the harder they fall.
A bird in the hand is worth two in the bush.
A bird never flew on one wing.
Birds in their little nests agree.
Birds of a feather flock together.
The bleating of the kid excites the tiger.
A bleating sheep loses a bite.
Blessed is he who expects nothing, for he shall never be disappointed.
Blessings brighten as they take their flight.
Blood is thicker than water.
Blood will tell.
Blue are the hills that are far away.
Boys will be boys.
Brag is a good dog, but Holdfast is better.
Brave men lived before Agamemnon.
The bread never falls but on its buttered side.
Brevity is the soul of wit.
A bully is always a coward.
A burnt child dreads the fire.
The busiest men have the most leisure.
Business before pleasure.
Buy in the cheapest market and sell in the dearest.
The buyer has need of a hundred eyes, the seller of but one.
The caribou feeds the wolf, but it is the wolf who keeps the caribou strong.
A carpenter is known by his chips.
A cat in gloves catches no mice.
A cat may look at a king.
The cat would eat fish, but would not wet her feet.
A chain is no stronger than its weakest link.
A change is as good as a rest.
Charity begins at home.
Charity covers a multitude of sins.
Cheats never prosper.
A cherry year, a merry year; a plum year, a dumb year.
The child is the father of the man.
Children and fools tell the truth.
Circumstances alter cases.
A civil question deserves a civil answer.
Civility costs nothing.
A clean conscience is a good pillow.
A clever hawk hides its claws.
Clothes make the man.
Cold hands, warm heart.
Come live with me and you’ll know me.
Coming events cast their shadows before.
Common fame is seldom to blame.
The company makes the feast.
Comparisons are odious.
Confession is good for the soul.
Conscience makes cowards of us all.
Constant dropping wears away a stone.
The course of true love never did run smooth.
The cowl does not make the monk.
A creaking door hangs longest.
Crime doesn’t pay.
Curiosity killed the cat.
Curses, like chickens, come home to roost.
The customer is always right.
Cut your coat according to your cloth.
The darkest hour is just before the dawn.
Dead men don’t bite.
Delays are dangerous.
Desperate diseases must have desperate remedies.
The Devil is in the details.
Diamond cuts diamond.
Different strokes for different folks.
The difficult is done at once; the impossible takes a little longer.
Diligence is the mother of good luck.
Dirty water will quench fire.
Discretion is the better part of valour.
Distance lends enchantment to the view.
Divide and rule.
Do as I say, not as I do.
Do as you would be done by.
Do not call a wolf to help you against the dogs.
Do not grieve that rose-trees have thorns, rather rejoice that thorny bushes bear roses.
Do not meet troubles halfway.
Do not spoil the ship for a ha’porth of tar.
Do not throw pearls to swine.
Do right and fear no man.
Do unto others as you would they should do unto you.
Dog does not eat dog.
A dog is for life, not just for Christmas.
A dog that will fetch a bone will carry a bone.
Dogs bark, but the caravan goes on.
Dogs look up to you, cats look down on you, pigs is equal.
Don’t care was made to care.
Don’t change horses in mid-stream.
Don’t count your chickens before they are hatched.
Don’t cross the bridge till you come to it.
Don’t cry before you’re hurt.
Don’t cut off your nose to spite your face.
Don’t go near the water until you learn how to swim.
Don’t halloo till you are out of the wood.
Don’t put all your eggs in one basket.
Don’t put the cart before the horse.
Don’t sell the skin till you have caught the bear.
Don’t teach your grandmother to suck eggs.
Don’t throw out your dirty water until you get in fresh.
Don’t throw the baby out with the bathwater.
A door must either be shut or open.
Dreams go by contraries.
A dripping June sets all in tune.
Drive gently over the stones.
Eagles don’t catch flies.
The early bird catches the worm.
The early man never borrows from the late man.
Early to bed and early to rise, makes a man healthy, wealthy, and wise.
East is east, and west is west.
East, west, home’s best.
Easy come, easy go.
Easy does it.
Eat to live, not live to eat.
Eat, drink, and be merry, for tomorrow we die.
Empty sacks will never stand upright.
Empty vessels make the most sound.
The end crowns the work.
The end justifies the means.
The enemy of my enemy is my friend.
Enough is as good as a feast.
Enough is enough.
Even a worm will turn.
Every cloud has a silver lining.
Every dog has his day.
Every dog is allowed one bite.
Every herring must hang by its own gill.
Every land has its own law.
Every little helps.
Every man for himself.
Every man has his price.
Every man is the architect of his own fortune.
Every man to his taste.
Every man to his trade.
Every picture tells a story.
Every tub must stand on its own bottom.
Everybody’s business is nobody’s business.
Everyone speaks well of the bridge which carries him over.
Everyone stretches his legs according to the length of his coverlet.
Everything has an end.
Evil communications corrupt good manners.
Evil doers are evil dreaders.
Evil to him who evil thinks.
Example is better than precept.
The exception proves the rule.
Experience is the best teacher.
Experience is the father of wisdom.
Experience keeps a dear school.
Extremes meet.
The eye of a master does more work than both his hands.
The eyes are the window of the soul.
Fact is stranger than fiction.
Facts are stubborn things.
Fair and softly goes far in a day.
A fair exchange is no robbery.
Fair play’s a jewel.
Faith will move mountains.
Fall down seven times, get up eight.
Familiarity breeds contempt.
A fault confessed is half redressed.
Feed a cold and starve a fever.
Feed a dog for three days and he will remember your kindness for three years; feed a cat for three years and she will forget your kindness in three days.
Fields have eyes, and woods have ears.
Fight fire with fire.
Finders keepers, losers weepers.
Findings keepings.
Fine feathers make fine birds.
Fine words butter no parsnips.
Fingers were made before forks.
Fire is a good servant but a bad master.
First catch your hare.
First come, first served.
First impressions are the most lasting.
First things first.
First thoughts are best.
First up, best dressed.
The fish always stinks from the head downwards.
Fish and guests smell after three days.
A fool and his money are soon parted.
A fool may give a wise man counsel.
Fool me once, shame on you; fool me twice, shame on me.
Fools and bairns should never see half-done work.
Fools ask questions that wise men cannot answer.
Fools build houses and wise men live in them.
Fools for luck.
Fools rush in where angels fear to tread.
For want of a nail the shoe was lost; for want of a shoe the horse was lost; and for want of a horse the man was lost.
Forewarned is forearmed.
Fortune favours fools.
Fortune favours the brave.
Four eyes see more than two.
A friend in need is a friend indeed.
The frog in the well knows nothing of the sea.
From clogs to clogs is only three generations.
From shirtsleeves to shirtsleeves in three generations.
From the sublime to the ridiculous is only a step.
Full cup, steady hand.
Garbage in, garbage out.
Genius is an infinite capacity for taking pains.
Give a dog a bad name and hang him.
Give and take is fair play.
Give credit where credit is due.
Go abroad and you’ll hear news of home.
Go further and fare worse.
Gold may be bought too dear.
A golden key can open any door.
A good beginning makes a good ending.
Good fences make good neighbours.
A good horse cannot be of a bad colour.
The good is the enemy of the best.
Good men are scarce.
Good seed makes a good crop.
The grass is always greener on the other side of the fence.
A great book is a great evil.
Great minds think alike.
Great oaks from little acorns grow.
The greater the truth, the greater the libel.
A guilty conscience needs no accuser.
Half a loaf is better than no bread.
The half is better than the whole.
Half the truth is often a whole lie.
The hand that rocks the cradle rules the world.
Handsome is as handsome does.
Happy is the bride that the sun shines on.
Happy is the country which has no history.
Hard cases make bad law.
Hard words break no bones.
Haste makes waste.
Hasty climbers have sudden falls.
Hawks will not pick out hawks’ eyes.
He gives twice who gives quickly.
He laughs best who laughs last.
He lives long who lives well.
He that cannot obey cannot command.
He that complies against his will is of his own opinion still.
He that drinks beer, thinks beer.
He that goes a-borrowing, goes a-sorrowing.
He that lives in hope dances to an ill tune.
He that touches pitch shall be defiled.
He that will not when he may, when he will he shall have nay.
He that would eat the fruit must climb the tree.
He travels fastest who travels alone.
He who excuses, accuses himself.
He who fights and runs away, may live to fight another day.
He who hesitates is lost.
He who is absent is always in the wrong.
He who laughs last, laughs longest.
He who pays the piper calls the tune.
He who plants thorns should not expect to gather roses.
He who rides a tiger is afraid to dismount.
He who wills the end, wills the means.
Hear all, see all, say nowt.
The higher the monkey climbs the more he shows his tail.
History repeats itself.
Home is home though it’s never so homely.
Home is where the heart is.
Homer sometimes nods.
Honesty is the best policy.
Honey catches more flies than vinegar.
Hope deferred makes the heart sick.
Hope for the best and prepare for the worst.
Hope is a good breakfast but a bad supper.
Hope springs eternal.
Horses for courses.
A house divided cannot stand.
Hunger drives the wolf out of the wood.
Hunger is the best sauce.
A hungry man is an angry man.
Hurry no man’s cattle.
Idle people have the least leisure.
Idleness is the root of all evil.
If anything can go wrong, it will.
If at first you don’t succeed, try, try, try again.
If Candlemas day be sunny and bright, winter will have another flight; if Candlemas day be cloudy with rain, winter is gone, and won’t come again.
If every man would sweep his own doorstep the city would soon be clean.
If in February there be no rain, ’tis neither good for hay nor grain.
If it ain’t broke, don’t fix it.
If it sounds too good to be true, it probably is.
If it were not for hope, the heart would break.
If life hands you lemons, make lemonade.
If the cap fits, wear it.
If the shoe fits, wear it.
If the sky falls we shall catch larks.
If there were no receivers, there would be no thieves.
If two ride on a horse, one must ride behind.
If you are not the lead dog, the view never changes.
If you can walk you can dance, if you can talk you can sing.
If you can’t be good, be careful.
If you can’t beat them, join them.
If you can’t ride two horses at once, you shouldn’t be in the circus.
If you don’t like the heat, get out of the kitchen.
If you don’t make mistakes you don’t make anything.
If you don’t speculate, you can’t accumulate.
If you gently touch a nettle it’ll sting you for your pains; grasp it like a lad of mettle, an’ as soft as silk remains.
If you have to live in the river, it is best to be friends with the crocodile.
If you lie down with dogs, you will get up with fleas.
If you pay peanuts, you get monkeys.
If you play with fire you get burnt.
If you run after two hares you will catch neither.
If you want a thing done well, do it yourself.
If you want something done, ask a busy person.
If you want to live and thrive, let the spider run alive.
If you would be well served, serve yourself.
If youth knew, if age could.
If you’re not part of the solution, you’re part of the problem.
Ignorance is bliss.
Ignorance of the law is no excuse for breaking it.
Ill gotten goods never thrive.
Ill weeds grow apace.
Imitation is the sincerest form of flattery.
In for a penny, in for a pound.
In the country of the blind, the one-eyed man is king.
In vain the net is spread in the sight of the bird.
It doesn’t matter if a cat is black or white, as long as it catches mice.
It is a long lane that has no turning.
It is a poor dog that’s not worth whistling for.
It is a poor heart that never rejoices.
It is as cheap sitting as standing.
It is best to be on the safe side.
It is better to be born lucky than rich.
It is better to give than to receive.
It is better to travel hopefully than to arrive.
It is easier to pull down than to build up.
It is easy to be wise after the event.
It is good to make a bridge of gold to a flying enemy.
It is idle to swallow the cow and choke on the tail.
It is never too late to learn.
It is never too late to mend.
It is no use crying over spilt milk.
It is not spring until you can plant your foot upon twelve daisies.
It is the first step that is difficult.
It is the last straw that breaks the camel’s back.
It is too late to shut the stable-door after the horse has bolted.
It never rains but it pours.
It takes a whole village to bring up a child.
It takes all sorts to make a world.
It takes one to know one.
It takes two to make a bargain.
It takes two to make a quarrel.
It takes two to tango.
It’s a sin to steal a pin.
It’s an ill bird that fouls its own nest.
It’s an ill wind that blows nobody any good.
It’s dogged as does it.
It’s not what you know, it’s who you know.
Jack is as good as his master.
Jack of all trades and master of none.
Jam tomorrow and jam yesterday, but never jam today.
Judge not, that ye be not judged.
Justice delayed is justice denied.
Keep a thing seven years and you’ll always find a use for it.
Keep no more cats than will catch mice.
Keep your shop and your shop will keep you.
The king can do no wrong.
Kings have long arms.
Know thyself.
Knowledge is power.
The kumara does not speak of its own sweetness.
The labourer is worthy of his hire.
The last drop makes the cup run over.
Laugh and the world laughs with you; weep and you weep alone.
Laughter is the best medicine.
Learning is better than house and land.
Least said, soonest mended.
Lend your money and lose your friend.
Length begets loathing.
The leopard does not change his spots.
Less is more.
Let sleeping dogs lie.
Let the buyer beware.
Let the cobbler stick to his last.
Let them laugh that win.
Let well alone.
A liar ought to have a good memory.
A lie is halfway round the world before the truth has got its boots on.
Life begins at forty.
Life isn’t all beer and skittles.
Light come, light go.
Lightning never strikes the same place twice.
Like breeds like.
Like father, like son.
Like master, like man.
Like mother, like daughter.
Like will to like.
Listeners never hear any good of themselves.
Little birds that can sing and won’t sing must be made to sing.
Little fish are sweet.
Little leaks sink the ship.
A little learning is a dangerous thing.
Little pitchers have large ears.
A little pot is soon hot.
Little strokes fell great oaks.
Live and learn.
Live and let live.
A live dog is better than a dead lion.
Long foretold, long last; short notice, soon past.
The longest journey begins with a single step.
The longest way round is the shortest way home.
Look before you leap.
Lookers-on see most of the game.
Love and a cough cannot be hid.
Love begets love.
Love is blind.
Love laughs at locksmiths.
Love makes the world go round.
Love me little, love me long.
Love me, love my dog.
Love will find a way.
Lucky at cards, unlucky in love.
Make haste slowly.
Make hay while the sun shines.
Man cannot live by bread alone.
Man fears time, but time fears the pyramids.
A man is known by the company he keeps.
Man is the measure of all things.
The man who has once been bitten by the snake fears every piece of rope.
A man who is his own lawyer has a fool for his client.
Manners maketh man.
Many a little makes a mickle.
Many a mickle makes a muckle.
Many a true word is spoken in jest.
Many are called but few are chosen.
Many go out for wool and come home shorn.
Many hands make light work.
March comes in like a lion, and goes out like a lamb.
May chickens come cheeping.
Measure seven times, cut once.
Measure twice, cut once.
The mill cannot grind with the water that is past.
Misery loves company.
Misfortunes never come singly.
A miss is as good as a mile.
Moderation in all things.
Monday’s child is fair of face.
Money can’t buy happiness.
Money has no smell.
Money is power.
Money is the root of all evil.
Money isn’t everything.
Money makes a man.
Money makes money.
Money makes the mare to go.
Money talks.
Money, like manure, does no good till it is spread.
A moneyless man goes fast through the market.
More haste, less speed.
More people know Tom Fool than Tom Fool knows.
The more the merrier.
The more you get, the more you want.
The more you stir it the worse it stinks.
Morning dreams come true.
The mountains are high, and the emperor is far away.
A mouse may help a lion.
Much cry and little wool.
Much would have more.
The nail that sticks up gets hammered down.
A nation without a language is a nation without a heart.
Nature abhors a vacuum.
Near is my shirt, but nearer is my skin.
Necessity is the mother of invention.
Necessity knows no law.
Neither a borrower nor a lender be.
Never do evil that good may come of it.
Never is a long time.
Never let the sun go down on your anger.
Never look a gift horse in the mouth.
Never put off till tomorrow what you can do today.
Never say never.
Never send a boy to do a man’s job.
Never tell tales out of school.
Never too old to learn.
Never trouble trouble till trouble troubles you.
New brooms sweep clean.
New lords, new laws.
Ne’er cast a clout till May be out.
Night brings counsel.
No cure, no pay.
No foot, no horse.
No good deed goes unpunished.
No man can serve two masters.
No man is a hero to his valet.
No matter how long a log stays in the water, it doesn’t become a crocodile.
No names, no pack-drill.
No news is good news.
No one should be judge in his own cause.
No pain, no gain.
No rose without a thorn.
No time like the present.
None but the brave deserve the fair.
Nothing comes of nothing.
Nothing for nothing.
Nothing is certain but death and taxes.
Nothing is certain but the unforeseen.
Nothing is for ever.
Nothing should be done in haste but gripping a flea.
Nothing so bad but it might have been worse.
Nothing succeeds like success.
Nothing venture, nothing gain.
Nothing venture, nothing have.
Of two evils choose the less.
Offenders never pardon.
Old habits die hard.
An old poacher makes the best gamekeeper.
Old sins cast long shadows.
Once a —, always a —.
Once bitten, twice shy.
One cannot love and be wise.
One day honey, one day onion.
One does not wash one’s dirty linen in public.
One for sorrow, two for mirth; three for a wedding, four for a birth.
One for the mouse, one for the crow, one to rot, one to grow.
One good turn deserves another.
One half of the world does not know how the other half lives.
One hand for yourself and one for the ship.
One hand washes the other.
One hour’s sleep before midnight is worth two after.
One man may steal a horse, while another may not look over a hedge.
One man’s loss is another man’s gain.
One man’s meat is another man’s poison.
One nail drives out another.
One picture is worth ten thousand words.
One size does not fit all.
One step at a time.
One story is good till another is told.
One swallow does not make a summer.
One volunteer is worth two pressed men.
One wedding brings another.
One year’s seeding makes seven years’ weeding.
The opera isn’t over till the fat lady sings.
Opportunity makes a thief.
Opportunity never knocks twice at any man’s door.
Other times, other manners.
An ounce of practice is worth a pound of precept.
Out of debt, out of danger.
Out of sight, out of mind.
Out of the fullness of the heart the mouth speaks.
Out of the mouths of babes.
Parsley seed goes nine times to the Devil.
Patience is a virtue.
Pay beforehand was never well served.
A peck of March dust is worth a king’s ransom.
The pen is mightier than the sword.
A penny saved is a penny earned.
Penny wise and pound foolish.
Physician, heal thyself.
The pitcher will go to the well once too often.
Pity is akin to love.
A place for everything, and everything in its place.
Please your eye and plague your heart.
Politics makes strange bedfellows.
Possession is nine points of the law.
The post of honour is the post of danger.
A postern door makes a thief.
Power corrupts.
Practice makes perfect.
Practise what you preach.
Pretty is as pretty does.
Prevention is better than cure.
Pride feels no pain.
Pride goes before a fall.
Procrastination is the thief of time.
Promises, like pie-crust, are made to be broken.
The proof of the pudding is in the eating.
Punctuality is the politeness of princes.
Punctuality is the soul of business.
The quarrel of lovers is the renewal of love.
Quickly come, quickly go.
The race is not to the swift, nor the battle to the strong.
Rain before seven, fine before eleven.
Red sky at night, shepherd’s delight; red sky in the morning, shepherd’s warning.
A reed before the wind lives on, while mighty oaks do fall.
A rising tide lifts all boats.
Robin Hood could brave all weathers but a thaw wind.
A rolling stone gathers no moss.
Rome was not built in a day.
The rotten apple injures its neighbour.
Safe bind, safe find.
The same fire that melts the butter hardens the egg.
Save us from our friends.
The sea refuses no river.
Second thoughts are best.
See a pin and pick it up, all the day you’ll have good luck.
See no evil, hear no evil, speak no evil.
Seeing is believing.
Seek and ye shall find.
Self-praise is no recommendation.
Self-preservation is the first law of nature.
Sell in May and go away.
September blow soft, till the fruit’s in the loft.
Set a thief to catch a thief.
The sharper the storm, the sooner it’s over.
The shoemaker’s son always goes barefoot.
Short reckonings make long friends.
A shut mouth catches no flies.
Silence is golden.
Silence means consent.
Sing before breakfast, cry before night.
A slice off a cut loaf isn’t missed.
Slow and steady wins the race.
Slow but sure wins the race.
Small choice in rotten apples.
Small is beautiful.
So many men, so many opinions.
So many mists in March, so many frosts in May.
A soft answer turneth away wrath.
Something is better than nothing.
Soon ripe, soon rotten.
The sooner begun, the sooner done.
Sow dry and set wet.
A sow may whistle, though it has an ill mouth for it.
Spare at the spigot, and let out at the bung-hole.
Speak as you find.
Speak not of my debts unless you mean to pay them.
Speech is silver, but silence is golden.
The squeaking wheel gets the grease.
A stern chase is a long chase.
Sticks and stones may break my bones, but words will never hurt me.
A still tongue makes a wise head.
Still waters run deep.
A stitch in time saves nine.
Stolen fruit is sweet.
Straws tell which way the wind blows.
A stream cannot rise above its source.
Stretch your arm no further than your sleeve will reach.
Strike while the iron is hot.
The style is the man.
Success has many fathers, while failure is an orphan.
Sufficient unto the day is the evil thereof.
The sun loses nothing by shining into a puddle.
A swarm in May is worth a load of hay; a swarm in June is worth a silver spoon; but a swarm in July is not worth a fly.
Take care of the pence and the pounds will take care of themselves.
A tale never loses in the telling.
Talk is cheap.
Tastes differ.
There are as good fish in the sea as ever came out of it.
There are no birds in last year’s nest.
There are tricks in every trade.
There are two sides to every question.
There is a time and place for everything.
There is a time for everything.
There is always a first time.
There is always room at the top.
There is an exception to every rule.
There is honour among thieves.
There is luck in leisure.
There is luck in odd numbers.
There is measure in all things.
There is no accounting for tastes.
There is no little enemy.
There is no royal road to learning.
There is no such thing as bad weather, only the wrong clothes.
There is nothing like leather.
There is nothing new under the sun.
There is nothing so good for the inside of a man as the outside of a horse.
There is reason in the roasting of eggs.
There is safety in numbers.
There is truth in wine.
There’s many a slip between cup and lip.
There’s no great loss without some gain.
There’s no place like home.
There’s no smoke without fire.
There’s no such thing as a free lunch.
There’s none so deaf as those who will not hear.
They that dance must pay the fiddler.
They that live longest, see most.
They that sow the wind shall reap the whirlwind.
Things past cannot be recalled.
Think first and speak afterwards.
Think globally, act locally.
Think twice, cut once.
Third time lucky.
The third time pays for all.
Those who hide can find.
Those who live in glass houses shouldn’t throw stones.
Thought is free.
Three removals are as bad as a fire.
Three things are not to be trusted: a cow’s horn, a dog’s tooth, and a horse’s hoof.
Thrift is a great revenue.
Throw dirt enough, and some will stick.
Time and tide wait for no man.
Time flies.
Time is a great healer.
Time is money.
Time will tell.
Time works wonders.
Times change and we with time.
To err is human, to forgive divine.
To know all is to forgive all.
To the pure all things are pure.
Today you; tomorrow me.
Tomorrow is another day.
Tomorrow never comes.
The tongue always returns to the sore tooth.
Too many cooks spoil the broth.
Travel broadens the mind.
The tree is known by its fruit.
A trouble shared is a trouble halved.
Trust in God but tie your camel.
Truth is stranger than fiction.
Truth lies at the bottom of a well.
Truth will out.
Turn about is fair play.
Two heads are better than one.
Two is company, but three is none.
Two of a trade never agree.
Two wrongs don’t make a right.
The unexpected always happens.
Union is strength.
United we stand, divided we fall.
Until the lions produce their own historian, the story of the hunt will glorify only the hunter.
Up like a rocket, down like a stick.
Use it or lose it.
Variety is the spice of life.
Virtue is its own reward.
Walls have ears.
Walnuts and pears you plant for your heirs.
Wanton kittens make sober cats.
Waste not, want not.
A watched pot never boils.
We must learn to walk before we can run.
Wedlock is a padlock.
Well begun is half done.
What a neighbour gets is not lost.
What can you expect from a pig but a grunt?
What can’t be cured must be endured.
What everybody says must be true.
What goes around comes around.
What goes up must come down.
What is new cannot be true.
What Manchester says today, the rest of England says tomorrow.
What matters is what works.
What must be, must be.
What the eye doesn’t see, the heart doesn’t grieve over.
What the soldier said isn’t evidence.
What you don’t know can’t hurt you.
What you have, hold.
What you lose on the swings you gain on the roundabouts.
What you see is what you get.
What you spend, you have.
What you’ve never had you never miss.
Whatever is worth doing at all is worth doing well.
Whatever man has done, man may do.
What’s bred in the bone will come out in the flesh.
What’s done cannot be undone.
What’s sauce for the goose is sauce for the gander.
When all you have is a hammer, everything looks like a nail.
When elephants fight, it is the grass that suffers.
When house and land are gone and spent, then learning is most excellent.
When in doubt, do nowt.
When in Rome, do as the Romans do.
When one door shuts, another opens.
When spider webs unite, they can tie up a lion.
When the cat’s away, the mice will play.
When the going gets tough, the tough get going.
When the last tree is cut down, the last fish eaten, and the last stream poisoned, you will realize that you cannot eat money.
When the oak is before the ash, then you will only get a splash; when the ash is before the oak, then you may expect a soak.
When the wind is in the east, ’tis neither good for man nor beast.
When the wine is in, the wit is out.
When thieves fall out, honest men come by their own.
When things are at the worst they begin to mend.
When you are in a hole, stop digging.
Where bees are, there is honey.
Where the carcase is, there shall the eagles be gathered together.
Where there’s a will, there’s a way.
While there’s life there’s hope.
While two dogs are fighting for a bone, a third runs away with it.
Who knows most, speaks least.
Who says A must say B.
Who won’t be ruled by the rudder must be ruled by the rock.
Why buy a cow when milk is so cheap?
Why keep a dog and bark yourself?
A wilful man must have his way.
Wilful waste makes woeful want.
Winter never rots in the sky.
The wish is father to the thought.
With a sweet tongue and kindness, you can drag an elephant by a hair.
A woman without a man is like a fish without a bicycle.
Wonders will never cease.
A word to the wise is enough.
Work expands so as to fill the time available.
The worth of a thing is what it will bring.
You are what you eat.
You buy land, you buy stones; you buy meat, you buy bones.
You can drive out Nature with a pitchfork, but she keeps on coming back.
You can have too much of a good thing.
You can take a horse to the water, but you can’t make him drink.
You can take the boy out of the country but you can’t take the country out of the boy.
You cannot catch old birds with chaff.
You cannot get a quart into a pint pot.
You cannot get blood from a stone.
You cannot have your cake and eat it.
You cannot lose what you never had.
You cannot make bricks without straw.
You cannot put an old head on young shoulders.
You cannot run with the hare and hunt with the hounds.
You cannot shift an old tree without it dying.
You can’t make an omelette without breaking eggs.
You can’t please everyone.
You can’t put new wine in old bottles.
You can’t teach an old dog new tricks.
You can’t tell a book by its cover.
You can’t win them all.
You don’t get something for nothing.
You never know what you can do till you try.
You never miss the water till the well runs dry.
You pays your money and you takes your choice.
You scratch my back, I’ll scratch yours.
You should know a man seven years before you stir his fire.
You win a few, you lose a few.
Youth must be served.
`.trim().split('\n');
const provDay=new Intl.DateTimeFormat('en-US',{timeZone:'Asia/Jerusalem',year:'numeric',month:'numeric',day:'numeric'});
/* the order for one round through the list; the last of a round is never the first of the next */
function provOrder(round){const mix=r=>{let s=(r*2654435761^0x9e3779b9)>>>0;const rnd=()=>{s=s+0x6d2b79f5>>>0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296},O=PROVERBS.map((_,i)=>i);for(let i=O.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[O[i],O[j]]=[O[j],O[i]]}return O},O=mix(round);if(round===0){const S=SHOWN.map(p=>PROVERBS.indexOf(p)).filter(i=>i>=0);return[...S,...O.filter(i=>!S.includes(i))]}if(round>0&&O[0]===provOrder(round-1).at(-1))[O[0],O[1]]=[O[1],O[0]];return O}
function proverbFor(now=new Date()){const p=Object.fromEntries(provDay.formatToParts(now).map(q=>[q.type,+q.value])),day=Date.UTC(p.year,p.month-1,p.day)/864e5;if(new Date(day*864e5).getUTCDay()===4)return THURSDAY;
 /* days since Friday 1 January 2027, without the Thursdays */const D=day-Date.UTC(2027,0,1)/864e5,n=D-Math.floor(D/7),N=PROVERBS.length,round=Math.floor(n/N);return PROVERBS[provOrder(round)[n-round*N]]}
{const btn=document.getElementById('prov');let box=null;
 const shut=()=>{if(!box)return;box.remove();box=null;btn.setAttribute('aria-expanded','false');removeEventListener('pointerdown',out,true);removeEventListener('keydown',key,true)},out=e=>{if(!box.contains(e.target)&&!btn.contains(e.target))shut()},key=e=>{if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();shut();btn.focus()}};
 btn.onclick=()=>{if(box)return shut();const now=new Date(),el=(t,s)=>Object.assign(document.createElement(t),{textContent:s});box=document.createElement('div');box.id='provbox';box.setAttribute('role','status');box.append(el('small',now.toLocaleDateString('en-GB',{timeZone:'Asia/Jerusalem',weekday:'long',day:'numeric',month:'long'})),el('p',proverbFor(now)));const r=btn.getBoundingClientRect();box.style.top=r.bottom+8+'px';box.style.right=Math.max(8,Math.min(innerWidth-r.right,innerWidth-8-Math.min(340,innerWidth-16)))+'px';document.body.append(box);btn.setAttribute('aria-expanded','true');addEventListener('pointerdown',out,true);addEventListener('keydown',key,true)}}
