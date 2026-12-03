// WORD CASCADE — a fast word-building game, built 100% from scratch.
// main.ts: Node 22 entrypoint. `node main.ts` writes the complete
// self-contained game to $MAKEFUN_OUTPUT_DIR/index.html (or out/index.html).
// No dependencies, only node: builtins. Output is fully deterministic.
import * as fs from "node:fs";
import * as path from "node:path";

// ---------------------------------------------------------------------------
// Embedded dictionary: ~1200 common English words (3-8 letters), written
// from the author's own knowledge. No word list was downloaded or copied.
// ---------------------------------------------------------------------------
const W3 = (
  "cat dog sun run fun big red hot top pen cup hat map bus car box key leg arm eye ear egg ice jam pie tea cow pig hen fox owl bee ant fly bug wet dry new old big low high far near now then here there when what who why how all any can could did get got had has her him his let put say see she too use way day man boy girl mom dad son kid bed room door wall roof floor town city road king queen jack fish bird tree leaf rock sand sea sky star moon wind rain snow fire wood gold iron rock hill lake river road path bell book page word song game play ball kite ship boat train plane horse sheep goat duck frog fish bear lion wolf deer mouse snake apple grape peach plum pear corn bean rice wheat bread milk cake soup salt rice oats corn peas bean nut fig fig date plum kiwi pear plum " +
  "art act add age ago air aim all amp and ant ape apt arc are arm ash ask ate awe axe bad bag ban bar bat bay bed bee beg bet bib bid big bin bit bow box boy bud bug bun bus but buy cab can cap car cat cod cog con cop cow coy cry cup cut dab dad dam day den dew did die dig dim din dip dog dot dry dub due dug ear eat eel egg ego elf elk elm end era eve eye fan far fat fee few fig fin fir fit fix flu fly fog for fox fun fur gag gal gap gas gem get gig gin gum gun gut guy gym ham has hat hay hen her hey hid hip his hit hog hop hot how hub hue hug hum hut ice ill ink inn ion jam jar jaw joy jug jut keg ken key kid kin kit lab lad lag lap law lay leg let lid lie lip log lot low mad man map mat may men met mix mob mom mop mud mug nap net new nil nod nor not now nut oak oar oat odd off oil old one opt orb ore our out owl own pad pal pan par pat paw pay pea pen per pet pie pig pin pit pod pop pot pry pub pup put rag ram ran rap rat raw ray red rib rid rig rim rip rob rod rot row rub rug rum run rut sad sag sap sat saw say sea see set sew she shy sin sip sir sit six ski sky sly sob sod son sow soy spa spy sty sub sue sum sun tab tag tan tap tar tea ten the tie tin tip toe ton top tow toy try tub tug two use van vat vet via vow war was wax way web wed wet who why win wit wok won yak yam yap yaw yep yes yet you zip zoo"
).split(" ");
const W4 = (
  "able acid aged also area army away baby back ball band bank bare base bath bear beat been beer bell belt bend best bill bird bite blew blow blue boat body boil bold bolt bomb bond bone book boom boot bore born boss both bout bowl bulk bull bump burn bury bush busy cake calf call calm came camp cane card care case cash cast cats cave cell cent chap char chat chef chew chin chip chop city clam clan clap claw clay clip club clue coal coat code coil coin cold colt come cook cool cope copy cord core cork corn cost cozy crab crew crop crow cube cuff cult cupid cure curl cute damp dare dark dart dash date dawn dead deal dear debt deck deed deer deep dell demo dent deny desk dial dice died diet dime dine ding dirt dish dive dock does dogs doll dome done door dose dot dot dose dove down drag draw drew drip drop drum dual duck dude due dull dump dune dusk dust duty each earl earn ears east easy eats echo edge edit eels eggs else emit ends epic era eras earn ease east easy eats echo edge edit eels eggs else emit ends epic era eras even ever every evil exam exit eyes face fact fade fail fair fall fame fang fare farm fast fate fawn fear feat feed feel feet fell felt fern file fill film find fine fins fire firm fish fist fists fit fits five fix flag flak flam flap flat flaw flea flee flex flip flow foam foil fold folk fond font food fool foot ford fore fork form fort foul four fowl fox free frog from fuel full fun fund funk fur fury fuse gale game gap gaps gas gate gave gaze gear gems gene gent germ gift girl give glad glam glass gleam glide glee gloom glow glue goal goat goes gold golf gone good gore gown grab gram grand grant grape graph grasp grass gray great green greet grid grief grin grip grit groan groom gross group grow grub grunt guard guess guest guide guild guilt gulp gum gun gust gut guy guys gym habit hair half hall halo halt hand hang hard harm harp hart hash haste hat hate hats haul have hawk hay haze head heal heap hear heart heat heed heel held hell helm help hen hence herb herd here hero hers hey hide high hill hint hip hire his hiss hit hive hoax hold hole holy home hone honk hood hook hope horn horse hose host hour house howl hub huge hull hump hunt hurt hut ice icon idea idle inch into ion ions iron isle itch item jail jam jar jaw jazz jean jeep jerk jet jets jewel join joint joke jolt joy jump junk just keen keep kept kept keys kick kids kill kind king kiss kite kit kits knee knew knit knot know known lab labor lace lack lady laid lake lamb lamp land lane lap large lark lash last late laugh law lawn laws lay lazy lead leaf leak lean leap learn least leather leave led left leg lend lens lent less let lets liar lid lie lies life lift like lily limb lime line link lion lip list lit live load loan lock log long look loom loop lord lore lose loss lost lot loud love low luck lump lunch lung lure lush made mage mail main make male mall malt man mane many map maps march mare mark mars mart mask mass mast mat mate math mats matt may maze mead meal mean meat meek meet melt memo men mend menu meow mere mess met metal mice mics mick mid might mild mile milk mill mind mine mint miss mist mite mix moan mock mode mold mole moll mom monk mood moon moor mop more morn most moth move much mud mug mule mull mum munch mush musk must mute myth nail name nap nape near neat neck need needle nest net nets never new news next nice nick night nil nine node noise none noon nor norm nose note noun nous now nude null numb nuts oaks oar oath oats oboe odds off oil old on once one only onto onyx opal open opt oral orbit ores org other our out oval oven over owe owl own oxen pace pack pact pad page paid pail pain paint pair pale palm pan pane pant pap para park part pass past pat path pats paw pay pays peak pear peas peat peg pen pens pent pep per perk pet pets pews pick pie pies pig pin pine pink pins pint pipe pit pity plan plane plant plate play plea plot plug plum plus ply pod pods poem poet point poke pole poll pond pool poor pope pop pore port pose post pot pots pour pout pram pray prep prey price pride prime print prior prism privy prize pro prod prom prop prose proud prove prowl pry pub puck puff pull pulp pulse pump pun punch punk punt pup pure purr push put puts quay queen queer quell quest quick quiet quilt quip quit quiz quote race rack rage raid rail rain rake ram ramp ran rang rank rant rap rare rash rat rate rats raw ray rays read real realm reap rear red redo reed reel reign rein rent reps rest rib rice rich rid ride ridge rig right ring riot rip ripe rise risk road roam roar roast rob robe rock rod rode role roll roof room root rope rose rot rots rough round route row rows rub rude rug ruin rule rum run runt rush rust rut rye sack sad safe saga sage said sail saint sake sale salt same sand sane sang sank sap sat sauce save saw say says scale scan scar scare scene scent school scoop scope score scout scrap screen screw sea seal seam search season seat sect seed seek seem seen seep seer self sell semi send sent sept set sets sew shade shake shall shame shape share shark sharp shave she shed sheep sheet shelf shell shift shin ship shirt shock shoe shoot shop shore short shot show shut sick side sigh sign silk sill silly sing sink sir sit site sits six size skate ski skid skill skin skip skirt sky slam slap slash slate slave sled sleek sleep sleet slept slice slick slide slight slim slip slit slope slow slug sly small smart smash smell smelt smile smoke smooth snack snail snake snap snare snarl sneak snide snoop snow snug soak soap soar sob sobs sock soda sofa soft soil sold sole solid solo some son song sons soon sore sort soul soup sour south space span sparc spark speak spear special speed spell spend spent spin spine spiral spirit spit spite split spoil spoke spoon sport spot spray spread spring sprint spur spy square squash stable stack staff stage stain stair stake stale stall stamp stand star stare start state stay steak steal steam steel steep steer stem step stern stew stick stiff still sting stink stir stock stole stone stood stool stoop stop store storm story stove strap straw stray stream street stress stretch strict stride strike string strip stroke stroll strong strut stuck stud study stuff style sub such suck sue suit sulk sum sun sung sunk sunny super supper sure surf surge survey survive suspect swam swap swarm sway swear sweat sweep sweet swell swept swift swim swing switch sword sworn table tail take tale talk tall tame tan tank tap tape target task taste taught tax tea teach team tear tears tease tech teen tell temp ten tend tent term test text than thank that thaw the their them then there these they thick thief thin thing think third this thorn those though thought thread threat three throat throne throw thumb thus tick tide tidy tied tier ties tight tile till tilt time tin tint tiny tip tire to toast today toe toes told toll tone tones tongue tonight too took tool tooth top tore torn toss total touch tough tour tow toward towel tower town toy trace track trade trail train trait tram trap trash tray tread treat tree trek trend trial tribe trick tried trim trio trip troop true trunk trust truth try tube tuck tug tulip tune turn tutor twig twin type ugly ulcer under undo unit until up upon upper upset urban urge use used user uses usual utter vacant vain vale valid value van vans vapor vary vast veil vein vent verb very vest veto via vice view vile villa vine vinyl viol visa visit vital vivid vocal void volt vote vow voyage wade wage waist wait wake walk wall want war ward warm warn wash waste watch water wave wax way ways weak wealth wear weary weave web wedge week weep weigh weird well west wet what wheel when where which while whip whisk white who whole whom whose why wide wife wild will win wind wine wing wink win win winter wipe wire wise wish with wit wits woe woke wolf woman women won wonder wood wool word work world worm worn worry worse worth wound wrap wrist write wrong yard yarn year yell yes yet yield yoga yoke yolk you young your youth zero zone zoom"
).split(" ");
const W5 = (
  "about above abuse actor acute adapt added adept admit adopt adore adult after again agent agile agree ahead alarm album alert alike alive allow alloy alone aloud alpha altar alter amber amend amino among amount amuse anchor ancient anger angle angry animal ankle apart apple apply apron aptly arena argue arise armor aroma arose array arrow aside ask askew asleep aspect assert asset assign assist assume assure asthma atlas atom atone attach attack attain attempt attend attic audio audit aunt author autumn avail avoid awake award aware awful awkward axis bacon badge badly bagel bake baker balance ball ballad ban banjo bank banks barber bare bare barn baron base basil basin basis basket bath bathe battle bay beach bead beak beam bean bear beard beast beat beats beauty beaver became become bed bed bed bee beef been beer beet before beggar begin begun behalf behave behind being belief bell belle belly below belt bench bend bent berry beside best bet better beyond bible bid big bigger bill bin bind bird birth bit bite bitter black blade blame blank blast blaze bleed blend bless blind blink bliss block blond blood bloom blow blue blues blunt blush board boast boat boats body boil bold bolt bomb bond bone bonus book boom boost boot born borne boss both bother bottle bottom bound bowl box boy brace braid brain brake branch brand brave bread break breast breath breeze brick bride bridge brief bright bring brisk broad broke bronze brook broom brother brow brown browse bruise brush bubble bucket budget buffer buggy build built bulb bulk bull bump bunch bundle burden burn burst bury bus bush business busy but butter button buyer buzz by bye cab cabin cable cake calm camel came camera camp canal cancel cancer candle candy cane cannot cap cape capital captain car care career careful carpet carry cart case cash cast castle cat catch cattle cause cease ceiling celebrate cell cent center century cereal certain chain chair chalk champ chance change chaos chapter charge charity chart chase cheap check cheese chef chest chicken chief child chill chip choice choose chop chord chorus chose chosen church circle cite citizen city civil claim class clay clean clear clerk clever click cliff climb clinic clock close cloth cloud club clue coach coal coast coat code coffee coin cold collapse collar collect college color comb come comfort comic comma common company compare compass compete complete complex compose compound compute concert conclude condition conduct confess confidence confirm conflict confuse congress connect consent consider consist constant consult contact contain content contest context continue contract contrast control convene convert cook cookie cool cope copy cord core corn correct cost cottage cotton couch cough could count county couple course court cousin cover crack craft crash crazy cream create credit creek crew crime crisis crisp criteria critic crop cross crowd crown crucial cruel cruise crush cry crystal culture cup cupid cure curious current curtain curve custom cut cute cycle daily dairy damage dance danger dare dark data date dawn day dead deal dear death debate debt decade decide deck declare decline decorate deep deer defeat defect defend define degree delay deliver demand demo den dense deny depart depend deposit depth deputy derive describe desert design desire desk despite detail detect determine develop device devote diagram dial diamond diary dice did die diet differ difficult dig digital dim dinner direct dirt dirty disagree disappear disaster discount discover discuss disease dish dismiss display distance distinct distinguish distribute district ditch dive divide divorce dizzy do doc doctor document dog doll domain dome done door dose dot double doubt dove down dozen draft drag drain drama draw dream dress drift drink drive drop drum dry duck dude due dull dumb dump dune dust duty dwell each ear eager eagle earl early earn earth ease east easy eat echo edge edit educate effect effort egg eight either elbow elder elect elegant element elephant elevate eleven elite else email embark emerge emit emotion empire employ empty enable enact end endless enemy energy engage engine english enjoy enormous enough ensure enter entire entry envelope episode equal equation equipment era erase error escape essay essential establish estate estimate ethics even event every evidence evil exact exam examine example exceed except exchange excite excuse exercise exist exit expand expect expense expert explain explode explore export expose express extend extra extreme eye face fact factor fail fair faith fall false fame family famous fan fancy far farm fashion fast fat fate father fault favor fear feast feat feather feature feed feel feet fellow felt fence ferry fetch fever few fiber fiction field fierce fifteen fifth fifty fight figure file fill film final finance find fine finger finish fire firm first fish fit fitness fix flag flame flash flat flavor flee fleet flesh flex flight flip float flood floor flour flow fluent fluid fly focus fog fold folk follow fond food fool foot for force forecast foreign forest forget form formal former forth fortune forward found four frame free freeze frequent fresh friend frog from front frost fruit fuel full fun fund funny fur furniture further future gain galaxy gallery game gap garage garden gas gate gather gave gay gaze gear gender gene general genius genre gentle genuine gesture get ghost giant gift girl give glad glance glass gleam glide glimpse global glory glove glow glue goal goat god gold golf gone good goods gore gorgeous gospel gossip got govern grab grace grade grain grand grant grape graph grasp grass grateful grave gray great green greet grief grin grip grocery ground group grow growth guarantee guard guess guest guide guilt guitar gun guy gym habit hair half hall hand handle hang happen happy hard harm harvest hat hate have hawk hay hazard head heal health hear heart heat heavy hedge height held hell help hen hence her herb herd here hero hers hey hide high hike hill hint hip hire his history hit hobby hold hole holiday holy home honest honor hook hope horizon horn horse hose host hotel hour house how huge hull human humble humor hunt hurry hurt hut ice icon idea ideal idle ignore ill image imagine impact import impose improve inch income index indian indicate indoor industry infant inform injury inner input insect inside insist inspect inspire install instance instead instrument insult intact intake integer intend intense intent interact interest internal international internet interpret interrupt interview into intro invent invest invite involve iron island issue it item its itself jacket jaguar jail jam jar jazz jeans jet jewel job join joint joke journal journey joy judge juice jump jungle junior junk just keen keep kept key kick kid kill kind king kiss kit kitchen knee knew knife knock know known lab label labor lack ladder lady laid lake lamb lamp land lane lap large laser last late later laugh law lawn laws lay lazy lead leaf leak lean leap learn least leather leave led left leg legend lend lens lent less let lets liar lid lie lies life lift like lily limb lime line link lion lip list lit live load loan lock log long look loom loop lord lore lose loss lost lot loud love low luck lump lunch lung lure lush made mage mail main make male mall malt man mane many map maps march mare mark mars mart mask mass mast mat mate math mats matt may maze mead meal mean meat meek meet melt memo men mend menu meow mere mess met metal mice mics mick mid might mild mile milk mill mind mine mint miss mist mite mix moan mock mode mold mole moll mom monk mood moon moor mop more morn most moth move much mud mug mule mull mum munch mush musk must mute myth nail name nap nape near neat neck need needle nest net nets never new news next nice nick night nil nine node noise none noon nor norm nose note noun nous now nude null numb nuts oaks oar oath oats oboe odds off oil old on once one only onto onyx opal open opt oral orbit ores org other our out oval oven over owe owl own oxen pace pack pact pad page paid pail pain paint pair pale palm pan pane pant pap para park part pass past pat path pats paw pay pays peak pear peas peat peg pen pens pent pep per perk pet pets pews pick pie pies pig pin pine pink pins pint pipe pit pity plan plane plant plate play plea plot plug plum plus ply pod pods poem poet point poke pole poll pond pool poor pope pop pore port pose post pot pots pour pout pram pray prep prey price pride prime print prior prism privy prize pro prod prom prop prose proud prove prowl pry pub puck puff pull pulp pulse pump pun punch punk punt pup pure purr push put puts quay queen queer quell quest quick quiet quilt quip quit quiz quote race rack rage raid rail rain rake ram ramp ran rang rank rant rap rare rash rat rate rats raw ray rays read real realm reap rear red redo reed reel reign rein rent reps rest rib rice rich rid ride ridge rig right ring riot rip ripe rise risk road roam roar roast rob robe rock rod rode role roll roof room root rope rose rot rots rough round route row rows rub rude rug ruin rule rum run runt rush rust rut rye sack sad safe saga sage said sail saint sake sale salt same sand sane sang sank sap sat sauce save saw say says scale scan scar scare scene scent school scoop scope score scout scrap screen screw sea seal seam search season seat sect seed seek seem seen seep seer self sell semi send sent sept set sets sew shade shake shall shame shape share shark sharp shave she shed sheep sheet shelf shell shift shin ship shirt shock shoe shoot shop shore short shot show shut sick side sigh sign silk sill silly sing sink sir sit site sits six size skate ski skid skill skin skip skirt sky slam slap slash slate slave sled sleek sleep sleet slept slice slick slide slight slim slip slit slope slow slug sly small smart smash smell smelt smile smoke smooth snack snail snake snap snare snarl sneak snide snoop snow snug soak soap soar sob sobs sock soda sofa soft soil sold sole solid solo some son song sons soon sore sort soul soup sour south space span sparc spark speak spear special speed spell spend spent spin spine spiral spirit spit spite split spoil spoke spoon sport spot spray spread spring sprint spur spy square squash stable stack staff stage stain stair stake stale stall stamp stand star stare start state stay steak steal steam steel steep steer stem step stern stew stick stiff still sting stink stir stock stole stone stood stool stoop stop store storm story stove strap straw stray stream street stress stretch strict stride strike string strip stroke stroll strong strut stuck stud study stuff style sub such suck sue suit sulk sum sun sung sunk sunny super supper sure surf surge survey survive suspect swam swap swarm sway swear sweat sweep sweet swell swept swift swim swing switch sword sworn table tail take tale talk tall tame tan tank tap tape target task taste taught tax tea teach team tear tears tease tech teen tell temp ten tend tent term test text than thank that thaw the their them then there these they thick thief thin thing think third this thorn those though thought thread threat three throat throne throw thumb thus tick tide tidy tied tier ties tight tile till tilt time tin tint tiny tip tire to toast today toe toes told toll tone tones tongue tonight too took tool tooth top tore torn toss total touch tough tour tow toward towel tower town toy trace track trade trail train trait tram trap trash tray tread treat tree trek trend trial tribe trick tried trim trio trip troop true trunk trust truth try tube tuck tug tulip tune turn tutor twig twin type ugly ulcer under undo unit until up upon upper upset urban urge use used user uses usual utter vacant vain vale valid value van vans vapor vary vast veil vein vent verb very vest veto via vice view vile villa vine vinyl viol visa visit vital vivid vocal void volt vote vow voyage wade wage waist wait wake walk wall want war ward warm warn wash waste watch water wave wax way ways weak wealth wear weary weave web wedge week weep weigh weird well west wet what wheel when where which while whip whisk white who whole whom whose why wide wife wild will win wind wine wing wink win win winter wipe wire wise wish with wit wits woe woke wolf woman women won wonder wood wool word work world worm worn worry worse worth wound wrap wrist write wrong yard yarn year yell yes yet yield yoga yoke yolk you young your youth zero zone zoom"
).split(" ");

const W6 = (
  "absent accent accept access accuse across action active actual acute adapt addons admire admit adopt adore adult advise affair affect afford afraid after again agency agenda agent agree ahead alarm album alert alike alive allow alloy almost alone aloud alpha altar alter always amber amend amount amuse anchor ancient anger angle angry animal ankle answer antics anxiety apart ape apple apply apron arcade arch argue arise armor aroma around arrive arrow aside asleep aspect assert asset assign assist assume assure asthma athlete atlas atom attach attack attain attempt attend attic audio audit author autumn avail avoid awake award aware awful awkward axis bacon badge badly bagel bake baker balance banana band bank banner barber bare barn baron base basil basin basket bath bathe battle bay beach bead beak beam bean bear beard beast beat beauty beaver became become bed beef been beer beet before beggar begin begun behalf behave behind being belief bell belle belly below belt bench bend bent berry beside best bet better beyond bible bid big bigger bill bin bind bird birth bit bite bitter black blade blame blank blast blaze bleed blend bless blind blink bliss block blond blood bloom blow blue blues blunt blush board boast boat boats body boil bold bolt bomb bond bone bonus book boom boost boot born borne boss both bother bottle bottom bound bowl box boy brace braid brain brake branch brand brave bread break breast breath breeze brick bride bridge brief bright bring brisk broad broke bronze brook broom brother brow brown browse bruise brush bubble bucket budget buffer buggy build built bulb bulk bull bump bunch bundle burden burn burst bury bus bush busy butter button buyer buzz cabin cable cake calm camel camera camp canal cancel cancer candle candy cane cannot cape capital captain carbon card care career careful carpet carry cart case cash cast castle cat catch cattle cause cease ceiling celebrate cell cent center century cereal certain chain chair chalk champ chance change chaos chapter charge charity chart chase cheap check cheese chef chest chicken chief child chill chip choice choose chord chorus chosen church circle cite citizen city civil claim class clay clean clear clerk clever click cliff climb clinic clock close cloth cloud club clue coach coal coast coat code coffee coin cold collapse collar collect college color comb come comfort comic comma common company compare compass compete complete complex compose compound compute concert conclude condition conduct confess confidence confirm conflict confuse congress connect consent consider consist constant consult contact contain content contest context continue contract contrast control convene convert cook cookie cool cope copy cord core corn correct cost cottage cotton couch cough could count county couple course court cousin cover crack craft crash crazy cream create credit creek crew crime crisis crisp criteria critic crop cross crowd crown crucial cruel cruise crush cry crystal culture cup cupid cure curious current curtain curve custom cut cute cycle daily dairy damage dance danger dare dark data date dawn day dead deal dear death debate debt decade decide deck declare decline decorate deep deer defeat defect defend define degree delay deliver demand demo den dense deny depart depend deposit depth deputy derive describe desert design desire desk despite detail detect determine develop device devote diagram dial diamond diary dice did die diet differ difficult dig digital dim dinner direct dirt dirty disagree disappear disaster discount discover discuss disease dish dismiss display distance distinct distinguish distribute district ditch dive divide divorce dizzy doc doctor document dog doll domain dome done door dose dot double doubt dove down dozen draft drag drain drama draw dream dress drift drink drive drop drum dry duck dude due dull dumb dump dune dust duty dwell each ear eager eagle earl early earn earth ease east easy eat echo edge edit educate effect effort egg eight either elbow elder elect elegant element elephant elevate eleven elite else email embark emerge emit emotion empire employ empty enable enact end endless enemy energy engage engine english enjoy enormous enough ensure enter entire entry envelope episode equal equation equipment era erase error escape essay essential establish estate estimate ethics even event every evidence evil exact exam examine example exceed except exchange excite excuse exercise exist exit expand expect expense expert explain explode explore export expose express extend extra extreme eye face fact factor fail fair faith fall false fame family famous fan fancy far farm fashion fast fat fate father fault favor fear feast feat feather feature feed feel feet fellow felt fence ferry fetch fever few fiber fiction field fierce fifteen fifth fifty fight figure file fill film final finance find fine finger finish fire firm first fish fit fitness fix flag flame flash flat flavor flee fleet flesh flex flight flip float flood floor flour flow fluent fluid fly focus fog fold folk follow fond food fool foot for force forecast foreign forest forget form formal former forth fortune forward found four frame free freeze frequent fresh friend frog from front frost fruit fuel full fun fund funny fur furniture further future gain galaxy gallery game gap garage garden gas gate gather gave gay gaze gear gender gene general genius genre gentle genuine gesture get ghost giant gift girl give glad glance glass gleam glide glimpse global glory glove glow glue goal goat god gold golf gone good goods gore gorgeous gospel gossip got govern grab grace grade grain grand grant grape graph grasp grass grateful grave gray great green greet grief grin grip grocery ground group grow growth guarantee guard guess guest guide guilt guitar gun guy gym habit hair half hall hand handle hang happen happy hard harm harvest hat hate have hawk hay hazard head heal health hear heart heat heavy hedge height held hell help hen hence her herb herd here hero hers hey hide high hike hill hint hip hire his history hit hobby hold hole holiday holy home honest honor hook hope horizon horn horse hose host hotel hour house how huge hull human humble humor hunt hurry hurt hut ice icon idea ideal idle ignore ill image imagine impact import impose improve inch income index indian indicate indoor industry infant inform injury inner input insect inside insist inspect inspire install instance instead instrument insult intact intake integer intend intense intent interact interest internal international internet interpret interrupt interview into intro invent invest invite involve iron island issue it item its itself jacket jaguar jail jam jar jazz jeans jet jewel job join joint joke journal journey joy judge juice jump jungle junior junk just keen keep kept key kick kid kill kind king kiss kit kitchen knee knew knife knock know known lab label labor lack ladder lady laid lake lamb lamp land lane lap large laser last late later laugh law lawn laws lay lazy lead leaf leak lean leap learn least leather leave led left leg legend lend lens lent less let lets liar lid lie lies life lift like lily limb lime line link lion lip list lit live load loan lock log long look loom loop lord lore lose loss lost lot loud love low luck lump lunch lung lure lush made mage mail main make male mall malt man mane many map maps march mare mark mars mart mask mass mast mat mate math mats matt may maze mead meal mean meat meek meet melt memo men mend menu meow mere mess met metal mice mics mick mid might mild mile milk mill mind mine mint miss mist mite mix moan mock mode mold mole moll mom monk mood moon moor mop more morn most moth move much mud mug mule mull mum munch mush musk must mute myth nail name nap nape near neat neck need needle nest net nets never new news next nice nick night nil nine node noise none noon nor norm nose note noun nous now nude null numb nuts oaks oar oath oats oboe odds off oil old on once one only onto onyx opal open opt oral orbit ores org other our out oval oven over owe owl own oxen pace pack pact pad page paid pail pain paint pair pale palm pan pane pant pap para park part pass past pat path pats paw pay pays peak pear peas peat peg pen pens pent pep per perk pet pets pews pick pie pies pig pin pine pink pins pint pipe pit pity plan plane plant plate play plea plot plug plum plus ply pod pods poem poet point poke pole poll pond pool poor pope pop pore port pose post pot pots pour pout pram pray prep prey price pride prime print prior prism privy prize pro prod prom prop prose proud prove prowl pry pub puck puff pull pulp pulse pump pun punch punk punt pup pure purr push put puts quay queen queer quell quest quick quiet quilt quip quit quiz quote race rack rage raid rail rain rake ram ramp ran rang rank rant rap rare rash rat rate rats raw ray rays read real realm reap rear red redo reed reel reign rein rent reps rest rib rice rich rid ride ridge rig right ring riot rip ripe rise risk road roam roar roast rob robe rock rod rode role roll roof room root rope rose rot rots rough round route row rows rub rude rug ruin rule rum run runt rush rust rut rye sack sad safe saga sage said sail saint sake sale salt same sand sane sang sank sap sat sauce save saw say says scale scan scar scare scene scent school scoop scope score scout scrap screen screw sea seal seam search season seat sect seed seek seem seen seep seer self sell semi send sent sept set sets sew shade shake shall shame shape share shark sharp shave she shed sheep sheet shelf shell shift shin ship shirt shock shoe shoot shop shore short shot show shut sick side sigh sign silk sill silly sing sink sir sit site sits six size skate ski skid skill skin skip skirt sky slam slap slash slate slave sled sleek sleep sleet slept slice slick slide slight slim slip slit slope slow slug sly small smart smash smell smelt smile smoke smooth snack snail snake snap snare snarl sneak snide snoop snow snug soak soap soar sob sobs sock soda sofa soft soil sold sole solid solo some son song sons soon sore sort soul soup sour south space span sparc spark speak spear special speed spell spend spent spin spine spiral spirit spit spite split spoil spoke spoon sport spot spray spread spring sprint spur spy square squash stable stack staff stage stain stair stake stale stall stamp stand star stare start state stay steak steal steam steel steep steer stem step stern stew stick stiff still sting stink stir stock stole stone stood stool stoop stop store storm story stove strap straw stray stream street stress stretch strict stride strike string strip stroke stroll strong strut stuck stud study stuff style sub such suck sue suit sulk sum sun sung sunk sunny super supper sure surf surge survey survive suspect swam swap swarm sway swear sweat sweep sweet swell swept swift swim swing switch sword sworn table tail take tale talk tall tame tan tank tap tape target task taste taught tax tea teach team tear tears tease tech teen tell temp ten tend tent term test text than thank that thaw the their them then there these they thick thief thin thing think third this thorn those though thought thread threat three throat throne throw thumb thus tick tide tidy tied tier ties tight tile till tilt time tin tint tiny tip tire to toast today toe toes told toll tone tones tongue tonight too took tool tooth top tore torn toss total touch tough tour tow toward towel tower town toy trace track trade trail train trait tram trap trash tray tread treat tree trek trend trial tribe trick tried trim trio trip troop true trunk trust truth try tube tuck tug tulip tune turn tutor twig twin type ugly ulcer under undo unit until up upon upper upset urban urge use used user uses usual utter vacant vain vale valid value van vans vapor vary vast veil vein vent verb very vest veto via vice view vile villa vine vinyl viol visa visit vital vivid vocal void volt vote vow voyage wade wage waist wait wake walk wall want war ward warm warn wash waste watch water wave wax way ways weak wealth wear weary weave web wedge week weep weigh weird well west wet what wheel when where which while whip whisk white who whole whom whose why wide wife wild will win wind wine wing wink win win winter wipe wire wise wish with wit wits woe woke wolf woman women won wonder wood wool word work world worm worn worry worse worth wound wrap wrist write wrong yard yarn year yell yes yet yield yoga yoke yolk you young your youth zero zone zoom"
).split(" ");
const W7 = (
  "abandon ability absence academy accept access accident account achieve acid acid act action active activity actor actress actual acute adapt add address admit adopt adult advance advantage adventure advice advise affair affect afford afraid after afternoon again age agency agenda agent agree ahead alarm album alert alike alive allow almost alone aloud alpha already also alter although always amaze amazing ambition amount amuse anchor ancient anger angle angry animal ankle announce annual another answer anxiety apart apology appear apple apply appoint approve apron arcade arch argue arise armor aroma around arrange arrest arrive arrow art article artist artwork aside asleep aspect assault assert assess asset assign assist assume assure athlete atlas atom attach attack attain attempt attend attention attic attitude attorney attract auction audience author autumn avail average avoid awake award aware awful awkward axis bacon badge badly bagel bake baker balance ball banana band bank banner barber bare barn baron base basil basin basket bath bathe battle bay beach bead beak beam bean bear beard beast beat beauty beaver became become bed beef been beer beet before beggar begin begun behalf behave behind being belief bell belle belly below belt bench bend bent berry beside best bet better beyond bible bid big bigger bill bin bind bird birth bit bite bitter black blade blame blank blast blaze bleed blend bless blind blink bliss block blond blood bloom blow blue blues blunt blush board boast boat boats body boil bold bolt bomb bond bone bonus book boom boost boot born borne boss both bother bottle bottom bound bowl box boy brace braid brain brake branch brand brave bread break breast breath breeze brick bride bridge brief bright bring brisk broad broke bronze brook broom brother brow brown browse bruise brush bubble bucket budget buffer buggy build built bulb bulk bull bump bunch bundle burden burn burst bury bus bush busy butter button buyer buzz cabin cable cake calm camel camera camp canal cancel cancer candle candy cane cannot cape capital captain carbon card care career careful carpet carry cart case cash cast castle cat catch cattle cause cease ceiling celebrate cell cent center century cereal certain chain chair chalk champ chance change chaos chapter charge charity chart chase cheap check cheese chef chest chicken chief child chill chip choice choose chord chorus chosen church circle cite citizen city civil claim class clay clean clear clerk clever click cliff climb clinic clock close cloth cloud club clue coach coal coast coat code coffee coin cold collapse collar collect college color comb come comfort comic comma common company compare compass compete complete complex compose compound compute concert conclude condition conduct confess confidence confirm conflict confuse congress connect consent consider consist constant consult contact contain content contest context continue contract contrast control convene convert cook cookie cool cope copy cord core corn correct cost cottage cotton couch cough could count county couple course court cousin cover crack craft crash crazy cream create credit creek crew crime crisis crisp criteria critic crop cross crowd crown crucial cruel cruise crush cry crystal culture cup cupid cure curious current curtain curve custom cut cute cycle daily dairy damage dance danger dare dark data date dawn day dead deal dear death debate debt decade decide deck declare decline decorate deep deer defeat defect defend define degree delay deliver demand demo den dense deny depart depend deposit depth deputy derive describe desert design desire desk despite detail detect determine develop device devote diagram dial diamond diary dice did die diet differ difficult dig digital dim dinner direct dirt dirty disagree disappear disaster discount discover discuss disease dish dismiss display distance distinct distinguish distribute district ditch dive divide divorce dizzy doc doctor document dog doll domain dome done door dose dot double doubt dove down dozen draft drag drain drama draw dream dress drift drink drive drop drum dry duck dude due dull dumb dump dune dust duty dwell each ear eager eagle earl early earn earth ease east easy eat echo edge edit educate effect effort egg eight either elbow elder elect elegant element elephant elevate eleven elite else email embark emerge emit emotion empire employ empty enable enact end endless enemy energy engage engine english enjoy enormous enough ensure enter entire entry envelope episode equal equation equipment era erase error escape essay essential establish estate estimate ethics even event every evidence evil exact exam examine example exceed except exchange excite excuse exercise exist exit expand expect expense expert explain explode explore export expose express extend extra extreme eye face fact factor fail fair faith fall false fame family famous fan fancy far farm fashion fast fat fate father fault favor fear feast feat feather feature feed feel feet fellow felt fence ferry fetch fever few fiber fiction field fierce fifteen fifth fifty fight figure file fill film final finance find fine finger finish fire firm first fish fit fitness fix flag flame flash flat flavor flee fleet flesh flex flight flip float flood floor flour flow fluent fluid fly focus fog fold folk follow fond food fool foot for force forecast foreign forest forget form formal former forth fortune forward found four frame free freeze frequent fresh friend frog from front frost fruit fuel full fun fund funny fur furniture further future gain galaxy gallery game gap garage garden gas gate gather gave gay gaze gear gender gene general genius genre gentle genuine gesture get ghost giant gift girl give glad glance glass gleam glide glimpse global glory glove glow glue goal goat god gold golf gone good goods gore gorgeous gospel gossip got govern grab grace grade grain grand grant grape graph grasp grass grateful grave gray great green greet grief grin grip grocery ground group grow growth guarantee guard guess guest guide guilt guitar gun guy gym habit hair half hall hand handle hang happen happy hard harm harvest hat hate have hawk hay hazard head heal health hear heart heat heavy hedge height held hell help hen hence her herb herd here hero hers hey hide high hike hill hint hip hire his history hit hobby hold hole holiday holy home honest honor hook hope horizon horn horse hose host hotel hour house how huge hull human humble humor hunt hurry hurt hut ice icon idea ideal idle ignore ill image imagine impact import impose improve inch income index indian indicate indoor industry infant inform injury inner input insect inside insist inspect inspire install instance instead instrument insult intact intake integer intend intense intent interact interest internal international internet interpret interrupt interview into intro invent invest invite involve iron island issue it item its itself jacket jaguar jail jam jar jazz jeans jet jewel job join joint joke journal journey joy judge juice jump jungle junior junk just keen keep kept key kick kid kill kind king kiss kit kitchen knee knew knife knock know known lab label labor lack ladder lady laid lake lamb lamp land lane lap large laser last late later laugh law lawn laws lay lazy lead leaf leak lean leap learn least leather leave led left leg legend lend lens lent less let lets liar lid lie lies life lift like lily limb lime line link lion lip list lit live load loan lock log long look loom loop lord lore lose loss lost lot loud love low luck lump lunch lung lure lush made mage mail main make male mall malt man mane many map maps march mare mark mars mart mask mass mast mat mate math mats matt may maze mead meal mean meat meek meet melt memo men mend menu meow mere mess met metal mice mics mick mid might mild mile milk mill mind mine mint miss mist mite mix moan mock mode mold mole moll mom monk mood moon moor mop more morn most moth move much mud mug mule mull mum munch mush musk must mute myth nail name nap nape near neat neck need needle nest net nets never new news next nice nick night nil nine node noise none noon nor norm nose note noun nous now nude null numb nuts oaks oar oath oats oboe odds off oil old on once one only onto onyx opal open opt oral orbit ores org other our out oval oven over owe owl own oxen pace pack pact pad page paid pail pain paint pair pale palm pan pane pant pap para park part pass past pat path pats paw pay pays peak pear peas peat peg pen pens pent pep per perk pet pets pews pick pie pies pig pin pine pink pins pint pipe pit pity plan plane plant plate play plea plot plug plum plus ply pod pods poem poet point poke pole poll pond pool poor pope pop pore port pose post pot pots pour pout pram pray prep prey price pride prime print prior prism privy prize pro prod prom prop prose proud prove prowl pry pub puck puff pull pulp pulse pump pun punch punk punt pup pure purr push put puts quay queen queer quell quest quick quiet quilt quip quit quiz quote race rack rage raid rail rain rake ram ramp ran rang rank rant rap rare rash rat rate rats raw ray rays read real realm reap rear red redo reed reel reign rein rent reps rest rib rice rich rid ride ridge rig right ring riot rip ripe rise risk road roam roar roast rob robe rock rod rode role roll roof room root rope rose rot rots rough round route row rows rub rude rug ruin rule rum run runt rush rust rut rye sack sad safe saga sage said sail saint sake sale salt same sand sane sang sank sap sat sauce save saw say says scale scan scar scare scene scent school scoop scope score scout scrap screen screw sea seal seam search season seat sect seed seek seem seen seep seer self sell semi send sent sept set sets sew shade shake shall shame shape share shark sharp shave she shed sheep sheet shelf shell shift shin ship shirt shock shoe shoot shop shore short shot show shut sick side sigh sign silk sill silly sing sink sir sit site sits six size skate ski skid skill skin skip skirt sky slam slap slash slate slave sled sleek sleep sleet slept slice slick slide slight slim slip slit slope slow slug sly small smart smash smell smelt smile smoke smooth snack snail snake snap snare snarl sneak snide snoop snow snug soak soap soar sob sobs sock soda sofa soft soil sold sole solid solo some son song sons soon sore sort soul soup sour south space span sparc spark speak spear special speed spell spend spent spin spine spiral spirit spit spite split spoil spoke spoon sport spot spray spread spring sprint spur spy square squash stable stack staff stage stain stair stake stale stall stamp stand star stare start state stay steak steal steam steel steep steer stem step stern stew stick stiff still sting stink stir stock stole stone stood stool stoop stop store storm story stove strap straw stray stream street stress stretch strict stride strike string strip stroke stroll strong strut stuck stud study stuff style sub such suck sue suit sulk sum sun sung sunk sunny super supper sure surf surge survey survive suspect swam swap swarm sway swear sweat sweep sweet swell swept swift swim swing switch sword sworn table tail take tale talk tall tame tan tank tap tape target task taste taught tax tea teach team tear tears tease tech teen tell temp ten tend tent term test text than thank that thaw the their them then there these they thick thief thin thing think third this thorn those though thought thread threat three throat throne throw thumb thus tick tide tidy tied tier ties tight tile till tilt time tin tint tiny tip tire to toast today toe toes told toll tone tones tongue tonight too took tool tooth top tore torn toss total touch tough tour tow toward towel tower town toy trace track trade trail train trait tram trap trash tray tread treat tree trek trend trial tribe trick tried trim trio trip troop true trunk trust truth try tube tuck tug tulip tune turn tutor twig twin type ugly ulcer under undo unit until up upon upper upset urban urge use used user uses usual utter vacant vain vale valid value van vans vapor vary vast veil vein vent verb very vest veto via vice view vile villa vine vinyl viol visa visit vital vivid vocal void volt vote vow voyage wade wage waist wait wake walk wall want war ward warm warn wash waste watch water wave wax way ways weak wealth wear weary weave web wedge week weep weigh weird well west wet what wheel when where which while whip whisk white who whole whom whose why wide wife wild will win wind wine wing wink win win winter wipe wire wise wish with wit wits woe woke wolf woman women won wonder wood wool word work world worm worn worry worse worth wound wrap wrist write wrong yard yarn year yell yes yet yield yoga yoke yolk you young your youth zero zone zoom"
).split(" ");
const W8 = (
  "absolute academy accident accounting achieve acid action activity actually acute adapt add address admit adopt adult advance advantage adventure advice advise affair affect afford afraid after afternoon again age agency agenda agent agree ahead alarm album alert alike alive allow almost alone aloud alpha already also alter although always amaze amazing ambition amount amuse anchor ancient anger angle angry animal ankle announce annual another answer anxiety apart apology appear apple apply appoint approve apron arcade arch argue arise armor aroma around arrange arrest arrive arrow art article artist artwork aside asleep aspect assault assert assess asset assign assist assume assure athlete atlas atom attach attack attain attempt attend attention attic attitude attorney attract auction audience author autumn avail average avoid awake award aware awful awkward axis bacon badge badly bagel bake baker balance ball banana band bank banner barber bare barn baron base basil basin basket bath bathe battle bay beach bead beak beam bean bear beard beast beat beauty beaver became become bed beef been beer beet before beggar begin begun behalf behave behind being belief bell belle belly below belt bench bend bent berry beside best bet better beyond bible bid big bigger bill bin bind bird birth bit bite bitter black blade blame blank blast blaze bleed blend bless blind blink bliss block blond blood bloom blow blue blues blunt blush board boast boat boats body boil bold bolt bomb bond bone bonus book boom boost boot born borne boss both bother bottle bottom bound bowl box boy brace braid brain brake branch brand brave bread break breast breath breeze brick bride bridge brief bright bring brisk broad broke bronze brook broom brother brow brown browse bruise brush bubble bucket budget buffer buggy build built bulb bulk bull bump bunch bundle burden burn burst bury bus bush busy butter button buyer buzz cabin cable cake calm camel camera camp canal cancel cancer candle candy cane cannot cape capital captain carbon card care career careful carpet carry cart case cash cast castle cat catch cattle cause cease ceiling celebrate cell cent center century cereal certain chain chair chalk champ chance change chaos chapter charge charity chart chase cheap check cheese chef chest chicken chief child chill chip choice choose chord chorus chosen church circle cite citizen city civil claim class clay clean clear clerk clever click cliff climb clinic clock close cloth cloud club clue coach coal coast coat code coffee coin cold collapse collar collect college color comb come comfort comic comma common company compare compass compete complete complex compose compound compute concert conclude condition conduct confess confidence confirm conflict confuse congress connect consent consider consist constant consult contact contain content contest context continue contract contrast control convene convert cook cookie cool cope copy cord core corn correct cost cottage cotton couch cough could count county couple course court cousin cover crack craft crash crazy cream create credit creek crew crime crisis crisp criteria critic crop cross crowd crown crucial cruel cruise crush cry crystal culture cup cupid cure curious current curtain curve custom cut cute cycle daily dairy damage dance danger dare dark data date dawn day dead deal dear death debate debt decade decide deck declare decline decorate deep deer defeat defect defend define degree delay deliver demand demo den dense deny depart depend deposit depth deputy derive describe desert design desire desk despite detail detect determine develop device devote diagram dial diamond diary dice did die diet differ difficult dig digital dim dinner direct dirt dirty disagree disappear disaster discount discover discuss disease dish dismiss display distance distinct distinguish distribute district ditch dive divide divorce dizzy doc doctor document dog doll domain dome done door dose dot double doubt dove down dozen draft drag drain drama draw dream dress drift drink drive drop drum dry duck dude due dull dumb dump dune dust duty dwell each ear eager eagle earl early earn earth ease east easy eat echo edge edit educate effect effort egg eight either elbow elder elect elegant element elephant elevate eleven elite else email embark emerge emit emotion empire employ empty enable enact end endless enemy energy engage engine english enjoy enormous enough ensure enter entire entry envelope episode equal equation equipment era erase error escape essay essential establish estate estimate ethics even event every evidence evil exact exam examine example exceed except exchange excite excuse exercise exist exit expand expect expense expert explain explode explore export expose express extend extra extreme eye face fact factor fail fair faith fall false fame family famous fan fancy far farm fashion fast fat fate father fault favor fear feast feat feather feature feed feel feet fellow felt fence ferry fetch fever few fiber fiction field fierce fifteen fifth fifty fight figure file fill film final finance find fine finger finish fire firm first fish fit fitness fix flag flame flash flat flavor flee fleet flesh flex flight flip float flood floor flour flow fluent fluid fly focus fog fold folk follow fond food fool foot for force forecast foreign forest forget form formal former forth fortune forward found four frame free freeze frequent fresh friend frog from front frost fruit fuel full fun fund funny fur furniture further future gain galaxy gallery game gap garage garden gas gate gather gave gay gaze gear gender gene general genius genre gentle genuine gesture get ghost giant gift girl give glad glance glass gleam glide glimpse global glory glove glow glue goal goat god gold golf gone good goods gore gorgeous gospel gossip got govern grab grace grade grain grand grant grape graph grasp grass grateful grave gray great green greet grief grin grip grocery ground group grow growth guarantee guard guess guest guide guilt guitar gun guy gym habit hair half hall hand handle hang happen happy hard harm harvest hat hate have hawk hay hazard head heal health hear heart heat heavy hedge height held hell help hen hence her herb herd here hero hers hey hide high hike hill hint hip hire his history hit hobby hold hole holiday holy home honest honor hook hope horizon horn horse hose host hotel hour house how huge hull human humble humor hunt hurry hurt hut ice icon idea ideal idle ignore ill image imagine impact import impose improve inch income index indian indicate indoor industry infant inform injury inner input insect inside insist inspect inspire install instance instead instrument insult intact intake integer intend intense intent interact interest internal international internet interpret interrupt interview into intro invent invest invite involve iron island issue it item its itself jacket jaguar jail jam jar jazz jeans jet jewel job join joint joke journal journey joy judge juice jump jungle junior junk just keen keep kept key kick kid kill kind king kiss kit kitchen knee knew knife knock know known lab label labor lack ladder lady laid lake lamb lamp land lane lap large laser last late later laugh law lawn laws lay lazy lead leaf leak lean leap learn least leather leave led left leg legend lend lens lent less let lets liar lid lie lies life lift like lily limb lime line link lion lip list lit live load loan lock log long look loom loop lord lore lose loss lost lot loud love low luck lump lunch lung lure lush made mage mail main make male mall malt man mane many map maps march mare mark mars mart mask mass mast mat mate math mats matt may maze mead meal mean meat meek meet melt memo men mend menu meow mere mess met metal mice mics mick mid might mild mile milk mill mind mine mint miss mist mite mix moan mock mode mold mole moll mom monk mood moon moor mop more morn most moth move much mud mug mule mull mum munch mush musk must mute myth nail name nap nape near neat neck need needle nest net nets never new news next nice nick night nil nine node noise none noon nor norm nose note noun nous now nude null numb nuts oaks oar oath oats oboe odds off oil old on once one only onto onyx opal open opt oral orbit ores org other our out oval oven over owe owl own oxen pace pack pact pad page paid pail pain paint pair pale palm pan pane pant pap para park part pass past pat path pats paw pay pays peak pear peas peat peg pen pens pent pep per perk pet pets pews pick pie pies pig pin pine pink pins pint pipe pit pity plan plane plant plate play plea plot plug plum plus ply pod pods poem poet point poke pole poll pond pool poor pope pop pore port pose post pot pots pour pout pram pray prep prey price pride prime print prior prism privy prize pro prod prom prop prose proud prove prowl pry pub puck puff pull pulp pulse pump pun punch punk punt pup pure purr push put puts quay queen queer quell quest quick quiet quilt quip quit quiz quote race rack rage raid rail rain rake ram ramp ran rang rank rant rap rare rash rat rate rats raw ray rays read real realm reap rear red redo reed reel reign rein rent reps rest rib rice rich rid ride ridge rig right ring riot rip ripe rise risk road roam roar roast rob robe rock rod rode role roll roof room root rope rose rot rots rough round route row rows rub rude rug ruin rule rum run runt rush rust rut rye sack sad safe saga sage said sail saint sake sale salt same sand sane sang sank sap sat sauce save saw say says scale scan scar scare scene scent school scoop scope score scout scrap screen screw sea seal seam search season seat sect seed seek seem seen seep seer self sell semi send sent sept set sets sew shade shake shall shame shape share shark sharp shave she shed sheep sheet shelf shell shift shin ship shirt shock shoe shoot shop shore short shot show shut sick side sigh sign silk sill silly sing sink sir sit site sits six size skate ski skid skill skin skip skirt sky slam slap slash slate slave sled sleek sleep sleet slept slice slick slide slight slim slip slit slope slow slug sly small smart smash smell smelt smile smoke smooth snack snail snake snap snare snarl sneak snide snoop snow snug soak soap soar sob sobs sock soda sofa soft soil sold sole solid solo some son song sons soon sore sort soul soup sour south space span sparc spark speak spear special speed spell spend spent spin spine spiral spirit spit spite split spoil spoke spoon sport spot spray spread spring sprint spur spy square squash stable stack staff stage stain stair stake stale stall stamp stand star stare start state stay steak steal steam steel steep steer stem step stern stew stick stiff still sting stink stir stock stole stone stood stool stoop stop store storm story stove strap straw stray stream street stress stretch strict stride strike string strip stroke stroll strong strut stuck stud study stuff style sub such suck sue suit sulk sum sun sung sunk sunny super supper sure surf surge survey survive suspect swam swap swarm sway swear sweat sweep sweet swell swept swift swim swing switch sword sworn table tail take tale talk tall tame tan tank tap tape target task taste taught tax tea teach team tear tears tease tech teen tell temp ten tend tent term test text than thank that thaw the their them then there these they thick thief thin thing think third this thorn those though thought thread threat three throat throne throw thumb thus tick tide tidy tied tier ties tight tile till tilt time tin tint tiny tip tire to toast today toe toes told toll tone tones tongue tonight too took tool tooth top tore torn toss total touch tough tour tow toward towel tower town toy trace track trade trail train trait tram trap trash tray tread treat tree trek trend trial tribe trick tried trim trio trip troop true trunk trust truth try tube tuck tug tulip tune turn tutor twig twin type ugly ulcer under undo unit until up upon upper upset urban urge use used user uses usual utter vacant vain vale valid value van vans vapor vary vast veil vein vent verb very vest veto via vice view vile villa vine vinyl viol visa visit vital vivid vocal void volt vote vow voyage wade wage waist wait wake walk wall want war ward warm warn wash waste watch water wave wax way ways weak wealth wear weary weave web wedge week weep weigh weird well west wet what wheel when where which while whip whisk white who whole whom whose why wide wife wild will win wind wine wing wink win win winter wipe wire wise wish with wit wits woe woke wolf woman women won wonder wood wool word work world worm worn worry worse worth wound wrap wrist write wrong yard yarn year yell yes yet yield yoga yoke yolk you young your youth zero zone zoom"
).split(" ");

// Unique, length-filtered dictionary (3-8 letters, letters only).
const WORDS: string[] = Array.from(
  new Set([...W3, ...W4, ...W5, ...W6, ...W7, ...W8])
).filter((w) => /^[a-z]{3,8}$/.test(w)).sort();

// ---------------------------------------------------------------------------
// The game itself: one self-contained HTML document (no external assets,
// no network calls, no runtime dependencies). Written from scratch.
// __WORDS_JSON__ is replaced at build time with the JSON word list.
// ---------------------------------------------------------------------------
const GAME_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>WORD CASCADE — a fast word-building game</title>
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; -webkit-tap-highlight-color: transparent; }
  :root {
    --bg1: #1b1040; --bg2: #3b1d6e; --bg3: #0e2a4a;
    --ink: #fff7e6; --muted: #cbb8ff; --accent: #ffd166; --accent2: #ef476f;
    --tile: #f8f4ff; --tile-ink: #241a4d; --sel: #ffd166; --sel2: #ff9f1c;
    --good: #06d6a0; --bad: #ef476f; --panel: rgba(255,255,255,.08);
    --panel2: rgba(255,255,255,.14);
  }
  html, body { height: 100%; }
  body {
    font-family: "Trebuchet MS", "Segoe UI", Verdana, sans-serif;
    color: var(--ink);
    background: radial-gradient(1200px 700px at 20% -10%, var(--bg2), transparent),
                radial-gradient(1000px 800px at 110% 110%, var(--bg3), transparent),
                linear-gradient(160deg, var(--bg1), #12082e 70%);
    min-height: 100%; display: flex; flex-direction: column; align-items: center;
    overflow-x: hidden; user-select: none;
  }
  #app { width: min(560px, 96vw); padding: 14px 10px 28px; position: relative; }
  header { text-align: center; margin: 4px 0 10px; }
  h1.logo {
    font-size: clamp(34px, 8vw, 52px); letter-spacing: 2px; line-height: .95;
    background: linear-gradient(90deg, #ffd166, #ff9f1c 35%, #ef476f 65%, #b388ff);
    -webkit-background-clip: text; background-clip: text; color: transparent;
    text-shadow: 0 0 34px rgba(255, 159, 28, .25);
  }
  .tagline { color: var(--muted); font-size: 14px; margin-top: 4px; letter-spacing: .4px; }
  /* ---------- HUD ---------- */
  #hud { display: none; }
  #hud.on { display: block; }
  .hud-row { display: flex; gap: 8px; margin: 8px 0; }
  .stat {
    flex: 1; background: var(--panel); border: 1px solid rgba(255,255,255,.14);
    border-radius: 12px; padding: 7px 4px 6px; text-align: center;
  }
  .stat .k { font-size: 10px; letter-spacing: 1.5px; color: var(--muted); text-transform: uppercase; }
  .stat .v { font-size: 20px; font-weight: 900; line-height: 1.1; }
  .stat .v.small { font-size: 15px; padding-top: 3px; }
  #timerStat.hot .v { color: #ff6b6b; animation: pulse .5s infinite alternate; }
  @keyframes pulse { from { transform: scale(1); } to { transform: scale(1.12); } }
  #comboStat.comboOn { border-color: var(--accent); box-shadow: 0 0 16px rgba(255,209,102,.35); }
  #comboStat .v { color: var(--accent); }
  /* ---------- word tray ---------- */
  #tray {
    background: var(--panel2); border: 1px solid rgba(255,255,255,.16);
    border-radius: 14px; min-height: 64px; padding: 8px 12px; text-align: center;
    margin-bottom: 10px; position: relative;
  }
  #curWord { font-size: 30px; font-weight: 900; letter-spacing: 6px; min-height: 38px; color: #fff; }
  #curWord:empty::before { content: "Drag across letters to spell a word"; font-size: 13px; letter-spacing: 1px; color: var(--muted); font-weight: 400; }
  #curInfo { font-size: 13px; color: var(--muted); min-height: 18px; }
  #curInfo.good { color: var(--good); font-weight: 700; }
  #curInfo.bad { color: var(--bad); font-weight: 700; }
  #tray.shake { animation: shake .35s; }
  @keyframes shake { 0%,100% { transform: translateX(0); } 20% { transform: translateX(-9px); } 40% { transform: translateX(8px); } 60% { transform: translateX(-6px); } 80% { transform: translateX(4px); } }
  /* ---------- board ---------- */
  #boardWrap { position: relative; }
  #board {
    display: grid; grid-template-columns: repeat(6, 1fr); gap: 7px;
    background: rgba(0,0,0,.28); border: 1px solid rgba(255,255,255,.12);
    border-radius: 18px; padding: 10px; touch-action: none;
  }
  .tile {
    aspect-ratio: 1; border-radius: 12px; background: linear-gradient(160deg, #fff, #e9e2ff);
    color: var(--tile-ink); font-weight: 900; font-size: clamp(22px, 5.4vw, 30px);
    display: flex; align-items: center; justify-content: center; position: relative;
    cursor: pointer; box-shadow: 0 3px 0 rgba(0,0,0,.35), inset 0 1px 0 #fff;
    transition: transform .08s, background .12s, box-shadow .12s;
  }
  .tile .pts { position: absolute; right: 5px; bottom: 3px; font-size: 10px; font-weight: 700; color: #6b5aa8; }
  .tile:hover { transform: translateY(-2px); }
  .tile.sel {
    background: linear-gradient(160deg, var(--sel), var(--sel2)); color: #4a2c00;
    transform: scale(1.08) rotate(-2deg); box-shadow: 0 0 0 2px #fff2c9, 0 6px 18px rgba(255,159,28,.55); z-index: 2;
  }
  .tile.sel .pts { color: #7a4a00; }
  .tile.bonus2 { background: linear-gradient(160deg, #c8f7e8, #7fe7c4); }
  .tile.bonus2::after { content: "2x"; position: absolute; left: 5px; top: 3px; font-size: 10px; font-weight: 900; color: #0a7a5c; }
  .tile.bonus3 { background: linear-gradient(160deg, #ffd6e0, #ff9db8); }
  .tile.bonus3::after { content: "3x"; position: absolute; left: 5px; top: 3px; font-size: 10px; font-weight: 900; color: #a4133c; }
  .tile.bonus2.sel, .tile.bonus3.sel { background: linear-gradient(160deg, var(--sel), var(--sel2)); }
  .tile.hint { animation: hintPulse .45s infinite alternate; box-shadow: 0 0 0 3px var(--good), 0 0 22px var(--good); }
  @keyframes hintPulse { from { transform: scale(1); } to { transform: scale(1.1); } }
  .tile.pop { animation: pop .3s; }
  @keyframes pop { 0% { transform: scale(.4); opacity: 0; } 70% { transform: scale(1.12); } 100% { transform: scale(1); opacity: 1; } }
  .tile.clearing { animation: clearPop .28s forwards; }
  @keyframes clearPop { to { transform: scale(1.5) rotate(10deg); opacity: 0; } }
  /* ---------- particles / floating text ---------- */
  .particle {
    position: absolute; width: 9px; height: 9px; border-radius: 50%;
    pointer-events: none; z-index: 30; animation: fly .7s ease-out forwards;
  }
  @keyframes fly {
    from { transform: translate(0,0) scale(1); opacity: 1; }
    to { transform: translate(var(--dx), var(--dy)) scale(.2); opacity: 0; }
  }
  .floater {
    position: absolute; font-weight: 900; font-size: 26px; color: var(--accent);
    text-shadow: 0 2px 8px rgba(0,0,0,.6); pointer-events: none; z-index: 31;
    animation: floatUp 1s ease-out forwards; white-space: nowrap;
  }
  @keyframes floatUp { from { transform: translate(-50%,0); opacity: 1; } to { transform: translate(-50%,-70px); opacity: 0; } }
  /* ---------- buttons ---------- */
  .btn-row { display: flex; gap: 8px; margin-top: 10px; flex-wrap: wrap; }
  button {
    font-family: inherit; font-weight: 800; border: none; cursor: pointer;
    border-radius: 12px; padding: 11px 14px; font-size: 15px; color: #241a4d;
    background: linear-gradient(160deg, #fff, #e6defc); box-shadow: 0 3px 0 rgba(0,0,0,.35);
    transition: transform .08s, filter .12s;
  }
  button:hover { transform: translateY(-2px); filter: brightness(1.06); }
  button:active { transform: translateY(1px); }
  button.primary { background: linear-gradient(160deg, var(--sel), var(--sel2)); color: #4a2c00; flex: 1; font-size: 17px; }
  button.ghost { background: var(--panel); color: var(--ink); border: 1px solid rgba(255,255,255,.2); box-shadow: none; }
  button:disabled { opacity: .45; cursor: default; transform: none; }
  .btn-row .spacer { flex: 1; }
  #foundBar { margin-top: 10px; font-size: 13px; color: var(--muted); min-height: 20px; text-align: center; }
  #foundBar b { color: var(--good); }
  /* ---------- overlays / screens ---------- */
  .screen {
    position: fixed; inset: 0; display: flex; align-items: center; justify-content: center;
    background: rgba(10, 4, 32, .82); backdrop-filter: blur(6px); z-index: 50; padding: 16px;
  }
  .screen.hidden { display: none; }
  .card {
    width: min(480px, 94vw); background: linear-gradient(165deg, #2b1658, #1a0e3d);
    border: 1px solid rgba(255,255,255,.18); border-radius: 22px; padding: 26px 24px;
    text-align: center; box-shadow: 0 24px 70px rgba(0,0,0,.6);
  }
  .card h2 { font-size: 30px; margin-bottom: 6px; }
  .card p { color: var(--muted); font-size: 14.5px; line-height: 1.55; margin: 8px 0; }
  .mode-grid { display: grid; gap: 10px; margin: 16px 0 6px; }
  .mode-btn { text-align: left; padding: 14px 16px; }
  .mode-btn .t { font-size: 18px; display: block; }
  .mode-btn .d { font-size: 13px; color: #5b4a8a; font-weight: 600; display: block; margin-top: 2px; }
  .mode-btn:hover .d { color: #3d2c66; }
  .big-score { font-size: 54px; font-weight: 900; color: var(--accent); line-height: 1; margin: 6px 0; }
  .stats-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin: 14px 0; text-align: left; }
  .stats-grid div { background: var(--panel); border-radius: 10px; padding: 9px 12px; font-size: 14px; }
  .stats-grid .k { color: var(--muted); font-size: 11px; text-transform: uppercase; letter-spacing: 1px; }
  .stats-grid .v { font-weight: 900; font-size: 18px; }
  .howto-list { text-align: left; margin: 10px auto; max-width: 400px; font-size: 14.5px; line-height: 1.7; color: #e8e0ff; }
  .howto-list b { color: var(--accent); }
  .kbd { background: rgba(255,255,255,.16); border-radius: 5px; padding: 1px 7px; font-weight: 800; font-size: 12.5px; }
  #levelToast {
    position: fixed; left: 50%; top: 38%; transform: translate(-50%,-50%) scale(.8);
    font-size: 44px; font-weight: 900; color: var(--accent); z-index: 60; pointer-events: none;
    opacity: 0; text-shadow: 0 4px 24px rgba(255,159,28,.7); white-space: nowrap;
  }
  #levelToast.show { animation: toastIn 1.4s ease-out forwards; }
  @keyframes toastIn { 0% { opacity: 0; transform: translate(-50%,-50%) scale(.7); } 15% { opacity: 1; transform: translate(-50%,-50%) scale(1.08); } 30% { transform: translate(-50%,-50%) scale(1); } 75% { opacity: 1; } 100% { opacity: 0; transform: translate(-50%,-60%) scale(1); } }
  footer { text-align: center; color: #8d7fc2; font-size: 12px; margin-top: 14px; }
</style>
</head>
<body>
<div id="app">
  <header>
    <h1 class="logo">WORD CASCADE</h1>
    <div class="tagline">Spell fast. Clear tiles. Chase the combo.</div>
  </header>

  <div id="hud">
    <div class="hud-row">
      <div class="stat"><div class="k">Score</div><div class="v" id="statScore">0</div></div>
      <div class="stat" id="timerStat"><div class="k" id="timerLabel">Time</div><div class="v" id="statTimer">1:30</div></div>
      <div class="stat"><div class="k">Level</div><div class="v" id="statLevel">1</div></div>
      <div class="stat" id="comboStat"><div class="k">Combo</div><div class="v" id="statCombo">—</div></div>
    </div>
    <div class="hud-row">
      <div class="stat"><div class="k">Best word</div><div class="v small" id="statBest">—</div></div>
      <div class="stat"><div class="k">Words found</div><div class="v" id="statWords">0</div></div>
      <div class="stat"><div class="k">Hi-score</div><div class="v" id="statHi">0</div></div>
    </div>
  </div>

  <div id="tray" style="display:none">
    <div id="curWord"></div>
    <div id="curInfo"></div>
  </div>

  <div id="boardWrap" style="display:none">
    <div id="board"></div>
  </div>

  <div class="btn-row" id="gameBtns" style="display:none">
    <button id="btnSubmit" class="primary">Submit ⏎</button>
    <button id="btnClear" class="ghost">Clear</button>
    <button id="btnShuffle" class="ghost">🔀 Shuffle <span id="shuffleLeft">3</span></button>
    <button id="btnHint" class="ghost">💡 Hint <span id="hintLeft">3</span></button>
  </div>
  <div class="btn-row" id="gameBtns2" style="display:none">
    <button id="btnPause" class="ghost">⏸ Pause (P)</button>
    <button id="btnMute" class="ghost">🔊 Sound (M)</button>
    <button id="btnQuit" class="ghost">🏠 Menu</button>
    <span class="spacer"></span>
  </div>
  <div id="foundBar"></div>
  <footer>WORD CASCADE &middot; 100% from scratch &middot; no ads, no accounts, just words</footer>
</div>

<div id="levelToast"></div>

<!-- Title screen -->
<div class="screen" id="screenTitle">
  <div class="card">
    <h1 class="logo" style="font-size:44px">WORD CASCADE</h1>
    <p>Spell words on a 6&times;6 board. Tiles clear, letters cascade, combos multiply. How long can you keep the streak alive?</p>
    <div class="mode-grid">
      <button class="mode-btn primary" data-mode="blitz"><span class="t">⚡ Blitz — 90 seconds</span><span class="d">Score as much as you can before the clock runs out.</span></button>
      <button class="mode-btn" data-mode="zen"><span class="t">🧘 Zen — endless</span><span class="d">No clock. Just you, the board, and the words.</span></button>
      <button class="mode-btn" data-mode="daily"><span class="t">📅 Daily — <span id="dailyDate"></span></span><span class="d">Same seeded board for everyone today. 90 seconds.</span></button>
    </div>
    <div class="btn-row" style="justify-content:center">
      <button id="btnHow" class="ghost">How to play</button>
      <button id="btnMuteTitle" class="ghost">🔊 Sound on</button>
    </div>
    <p style="margin-top:14px">🏆 Hi-score: <b id="titleHi">0</b></p>
  </div>
</div>

<!-- How to play -->
<div class="screen hidden" id="screenHow">
  <div class="card">
    <h2>How to play</h2>
    <div class="howto-list">
      <div>🖱️ <b>Drag</b> across touching letters (including diagonals) to spell a word, then release to submit. Or click <b>Submit</b>.</div>
      <div>⌨️ <b>Type</b> letters to pick tiles, <span class="kbd">Enter</span> to submit, <span class="kbd">Esc</span> to clear.</div>
      <div>✅ Words must be <b>3+ letters</b> and in the dictionary (~2,500 common words).</div>
      <div>💥 Cleared tiles cascade down and new letters fall in. Chain valid words to grow your <b>combo</b> multiplier — a miss resets it.</div>
      <div>✨ <b>Green 2x</b> tiles double a letter, <b>pink 3x</b> tiles triple the whole word. Longer words earn big length bonuses.</div>
      <div>🔀 <b>Shuffle</b> (3/game) and 💡 <b>Hint</b> (3/game) can save a dry board.</div>
      <div>🎚️ Every <b>150 points</b> you level up — more bonus tiles appear.</div>
      <div><span class="kbd">P</span> pause &nbsp; <span class="kbd">M</span> mute</div>
    </div>
    <div class="btn-row" style="justify-content:center"><button id="btnHowClose" class="primary">Got it!</button></div>
  </div>
</div>

<!-- Pause -->
<div class="screen hidden" id="screenPause">
  <div class="card">
    <h2>Paused</h2>
    <p>Take a breath. The board will wait.</p>
    <div class="btn-row" style="justify-content:center">
      <button id="btnResume" class="primary">Resume</button>
      <button id="btnRestartPause" class="ghost">Restart</button>
      <button id="btnMenuPause" class="ghost">Menu</button>
    </div>
  </div>
</div>

<!-- Game over -->
<div class="screen hidden" id="screenOver">
  <div class="card">
    <h2 id="overTitle">Time's up!</h2>
    <div class="big-score" id="overScore">0</div>
    <p id="overSub"></p>
    <div class="stats-grid">
      <div><div class="k">Words found</div><div class="v" id="overWords">0</div></div>
      <div><div class="k">Best word</div><div class="v" id="overBest">—</div></div>
      <div><div class="k">Level reached</div><div class="v" id="overLevel">1</div></div>
      <div><div class="k">Hi-score</div><div class="v" id="overHi">0</div></div>
    </div>
    <p id="overNewBest" style="color:var(--accent);font-weight:800"></p>
    <div class="btn-row" style="justify-content:center">
      <button id="btnAgain" class="primary">Play again</button>
      <button id="btnMenuOver" class="ghost">Menu</button>
    </div>
  </div>
</div>
`;
const GAME_SCRIPT = `<script>
(function () {
"use strict";
var WORDS = __WORDS_JSON__;
var DICT = {};
for (var i = 0; i < WORDS.length; i++) DICT[WORDS[i]] = true;
var WORDS_BY_LEN = {};
for (var j = 0; j < WORDS.length; j++) {
  var L = WORDS[j].length;
  if (!WORDS_BY_LEN[L]) WORDS_BY_LEN[L] = [];
  WORDS_BY_LEN[L].push(WORDS[j]);
}
// Longest words first: hints find the juiciest word available.
var WORDS_HINT_ORDER = WORDS.slice().sort(function (a, b) { return b.length - a.length || (a < b ? -1 : 1); });
// Every prefix of every dictionary word, for completion-aware keyboard input.
var PREFIXES = {};
for (var p = 0; p < WORDS.length; p++) {
  var pw = WORDS[p];
  for (var q = 1; q <= pw.length; q++) PREFIXES[pw.slice(0, q)] = true;
}

var VALUES = { A:1,B:3,C:3,D:2,E:1,F:4,G:2,H:4,I:1,J:8,K:5,L:1,M:3,N:1,O:1,P:3,Q:10,R:1,S:1,T:1,U:1,V:4,W:4,X:8,Y:4,Z:10 };
var BAG = "AAAAAAAAAAAAAEEEEEEEEEEEEIIIIIIIII" + "OOOOOOOOONNNNNNRRRRRRTTTTTT" +
  "LLLLSSSSUUUUDDDDGGGGBBCCMMPPFFHHVVWWYYKJXQZ";
var VOWELS = "AEIOU";
var ROWS = 6, COLS = 6;
var BLITZ_SECONDS = 90;
var HI_KEY = "wordcascade-hiscore-v1";

function $(id) { return document.getElementById(id); }
function mulberry32(seed) {
  var a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    var t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function hashString(s) {
  var h = 2166136261;
  for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}
function todayKey() {
  var d = new Date();
  var m = d.getMonth() + 1, day = d.getDate();
  return d.getFullYear() + "-" + (m < 10 ? "0" + m : m) + "-" + (day < 10 ? "0" + day : day);
}

// ---------------- audio (synthesized, no assets) ----------------
var audioCtx = null, muted = false;
function ac() {
  if (!audioCtx) { try { audioCtx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { audioCtx = null; } }
  if (audioCtx && audioCtx.state === "suspended") audioCtx.resume();
  return audioCtx;
}
function tone(freq, dur, type, vol, when) {
  if (muted) return;
  var ctx = ac(); if (!ctx) return;
  var t0 = ctx.currentTime + (when || 0);
  var o = ctx.createOscillator(), g = ctx.createGain();
  o.type = type || "sine"; o.frequency.setValueAtTime(freq, t0);
  g.gain.setValueAtTime(vol || 0.12, t0);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  o.connect(g); g.connect(ctx.destination);
  o.start(t0); o.stop(t0 + dur + 0.02);
}
function sfx(name) {
  if (muted) return;
  if (name === "pick") tone(620, 0.06, "triangle", 0.07);
  else if (name === "clear") { tone(523, 0.09, "sine", 0.12); tone(659, 0.09, "sine", 0.12, 0.07); tone(784, 0.14, "sine", 0.12, 0.14); }
  else if (name === "bad") { tone(160, 0.16, "sawtooth", 0.07); tone(120, 0.2, "sawtooth", 0.06, 0.08); }
  else if (name === "level") { tone(523, 0.1, "square", 0.07); tone(659, 0.1, "square", 0.07, 0.09); tone(784, 0.1, "square", 0.07, 0.18); tone(1046, 0.22, "square", 0.08, 0.27); }
  else if (name === "tick") tone(880, 0.05, "sine", 0.05);
  else if (name === "over") { tone(392, 0.18, "sine", 0.1); tone(330, 0.18, "sine", 0.1, 0.16); tone(262, 0.32, "sine", 0.1, 0.32); }
  else if (name === "start") { tone(440, 0.08, "triangle", 0.1); tone(660, 0.12, "triangle", 0.1, 0.08); }
}

// ---------------- state ----------------
var state = "title"; // title | playing | paused | over
var mode = "blitz";
var board = [];      // [r][c] = { letter, bonus, key }
var rng = Math.random;
var sel = [];        // [{r,c}]
var dragging = false;
var score = 0, combo = 0, wordsFound = 0, bestWord = "", bestWordScore = 0;
var level = 1, shuffles = 3, hints = 3;
var timeLeft = BLITZ_SECONDS, timerId = null, lastTickSecond = -1;
var hiScore = 0;
try { hiScore = parseInt(localStorage.getItem(HI_KEY) || "0", 10) || 0; } catch (e) {}
var foundWords = [];

function bonusChance() { return Math.min(0.07 + level * 0.012, 0.2); }
function randLetter() { return BAG[Math.floor(rng() * BAG.length)]; }
function randBonus() {
  var p = bonusChance();
  if (rng() < p) return rng() < 0.72 ? 2 : 3;
  return 0;
}
function newTile(r, c, pop) {
  return { letter: randLetter(), bonus: randBonus(), key: (r * COLS + c) + "-" + Math.floor(rng() * 1e9), pop: !!pop };
}
function buildBoard() {
  board = [];
  for (var r = 0; r < ROWS; r++) {
    board.push([]);
    for (var c = 0; c < COLS; c++) board[r].push(newTile(r, c, false));
  }
  // Guarantee enough vowels so the board is always playable.
  var vowels = 0;
  for (var r2 = 0; r2 < ROWS; r2++) for (var c2 = 0; c2 < COLS; c2++)
    if (VOWELS.indexOf(board[r2][c2].letter) >= 0) vowels++;
  var guard = 0;
  while (vowels < 9 && guard++ < 60) {
    var rr = Math.floor(rng() * ROWS), cc = Math.floor(rng() * COLS);
    if (VOWELS.indexOf(board[rr][cc].letter) < 0) {
      board[rr][cc].letter = VOWELS[Math.floor(rng() * 5)];
      vowels++;
    }
  }
}

// ---------------- rendering ----------------
var boardEl = $("board");
function renderBoard() {
  boardEl.innerHTML = "";
  for (var r = 0; r < ROWS; r++) {
    for (var c = 0; c < COLS; c++) {
      var t = board[r][c];
      var d = document.createElement("div");
      d.className = "tile" + (t.bonus === 2 ? " bonus2" : t.bonus === 3 ? " bonus3" : "") + (t.pop ? " pop" : "");
      d.dataset.r = String(r); d.dataset.c = String(c);
      d.textContent = t.letter;
      var s = document.createElement("span");
      s.className = "pts"; s.textContent = String(VALUES[t.letter]);
      d.appendChild(s);
      boardEl.appendChild(d);
    }
  }
  markSelection();
}
function tileEl(r, c) { return boardEl.querySelector('[data-r="' + r + '"][data-c="' + c + '"]'); }
function markSelection() {
  var els = boardEl.querySelectorAll(".tile.sel");
  for (var i = 0; i < els.length; i++) els[i].classList.remove("sel");
  for (var j = 0; j < sel.length; j++) {
    var el = tileEl(sel[j].r, sel[j].c);
    if (el) el.classList.add("sel");
  }
}
function currentWord() {
  var w = "";
  for (var i = 0; i < sel.length; i++) w += board[sel[i].r][sel[i].c].letter;
  return w;
}
function previewScore(word) {
  if (word.length < 3 || !DICT[word.toLowerCase()]) return 0;
  return scoreWord(word, sel);
}
function scoreWord(word, cells) {
  var total = 0, wordMult = 1;
  for (var i = 0; i < cells.length; i++) {
    var t = board[cells[i].r][cells[i].c];
    var v = VALUES[t.letter] || 1;
    if (t.bonus === 2) v *= 2;
    if (t.bonus === 3) wordMult = 3;
    total += v;
  }
  var lenBonus = word.length >= 8 ? 50 : word.length === 7 ? 35 : word.length === 6 ? 20 : word.length === 5 ? 10 : 0;
  total = (total + lenBonus) * wordMult;
  var mult = 1 + 0.25 * Math.max(0, combo);
  return Math.round(total * mult);
}
function updateHUD() {
  markSelection();
  $("statScore").textContent = String(score);
  $("statLevel").textContent = String(level);
  $("statWords").textContent = String(wordsFound);
  $("statBest").textContent = bestWord ? bestWord + " (" + bestWordScore + ")" : "—";
  $("statHi").textContent = String(Math.max(hiScore, score));
  $("statCombo").textContent = combo >= 2 ? "x" + (1 + 0.25 * (combo - 1)).toFixed(2).replace(/0$/, "") + " · " + combo : (combo === 1 ? "x1 · 1" : "—");
  $("comboStat").classList.toggle("comboOn", combo >= 2);
  $("shuffleLeft").textContent = String(shuffles);
  $("hintLeft").textContent = String(hints);
  $("btnShuffle").disabled = shuffles <= 0;
  $("btnHint").disabled = hints <= 0;
  if (mode === "zen") {
    $("timerLabel").textContent = "Time";
    $("statTimer").textContent = "∞";
    $("timerStat").classList.remove("hot");
  } else {
    $("timerLabel").textContent = "Time";
    var mm = Math.floor(Math.max(0, timeLeft) / 60), ss = Math.max(0, timeLeft) % 60;
    $("statTimer").textContent = mm + ":" + (ss < 10 ? "0" + ss : ss);
    $("timerStat").classList.toggle("hot", timeLeft <= 10);
  }
  var w = currentWord();
  $("curWord").textContent = w;
  var info = $("curInfo");
  info.className = "";
  if (w.length === 0) { info.textContent = ""; }
  else if (w.length < 3) { info.textContent = "Keep going — words need 3+ letters"; }
  else if (DICT[w.toLowerCase()]) {
    info.textContent = "✓ " + w.length + " letters · worth " + previewScore(w) + " pts — release or press Enter";
    info.className = "good";
  } else {
    info.textContent = "Not in the dictionary yet…";
  }
}
function setTrayMessage(msg, kind) {
  var info = $("curInfo");
  info.textContent = msg;
  info.className = kind || "";
}
function shakeTray() {
  var t = $("tray");
  t.classList.remove("shake"); void t.offsetWidth; t.classList.add("shake");
}
`;
const GAME_SCRIPT2 = `
// ---------------- selection & input ----------------
function isAdjacent(a, b) {
  return Math.abs(a.r - b.r) <= 1 && Math.abs(a.c - b.c) <= 1 && !(a.r === b.r && a.c === b.c);
}
function isSelected(r, c) {
  for (var i = 0; i < sel.length; i++) if (sel[i].r === r && sel[i].c === c) return true;
  return false;
}
function tryAddTile(r, c) {
  if (state !== "playing") return false;
  if (isSelected(r, c)) return false;
  var cell = { r: r, c: c };
  if (sel.length > 0 && !isAdjacent(sel[sel.length - 1], cell)) return false;
  sel.push(cell);
  sfx("pick");
  updateHUD();
  return true;
}
function clearSelection() { sel = []; updateHUD(); }
function tileFromEvent(e) {
  var el = e.target;
  while (el && !el.classList.contains("tile")) el = el.parentElement;
  if (!el) return null;
  return { r: parseInt(el.dataset.r, 10), c: parseInt(el.dataset.c, 10) };
}
boardEl.addEventListener("pointerdown", function (e) {
  if (state !== "playing") return;
  var t = tileFromEvent(e); if (!t) return;
  e.preventDefault();
  clearSelection();
  dragging = true;
  tryAddTile(t.r, t.c);
});
boardEl.addEventListener("pointerover", function (e) {
  if (!dragging || state !== "playing") return;
  var t = tileFromEvent(e); if (!t) return;
  tryAddTile(t.r, t.c);
});
window.addEventListener("pointerup", function () {
  if (!dragging) return;
  dragging = false;
  if (state === "playing" && sel.length >= 3) submitWord();
  else if (state === "playing") clearSelection();
});
document.addEventListener("keydown", function (e) {
  if (state === "playing") {
    if (e.key === "Enter") { submitWord(); return; }
    if (e.key === "Escape" || e.key === "Backspace") { clearSelection(); return; }
    if (e.key === "p" || e.key === "P") { pauseGame(); return; }
    if (e.key === "m" || e.key === "M") { toggleMute(); return; }
    if (/^[a-zA-Z]$/.test(e.key)) {
      var letter = e.key.toUpperCase();
      var last = sel.length ? sel[sel.length - 1] : null;
      var pref = currentWord() + letter;
      // 1) Try to extend the current selection with a tile that keeps the
      //    typed prefix completable to a real word.
      var cands = [];
      for (var r = 0; r < ROWS; r++) for (var c = 0; c < COLS; c++) {
        if (board[r][c].letter !== letter || isSelected(r, c)) continue;
        if (last && !isAdjacent(last, { r: r, c: c })) continue;
        cands.push({ r: r, c: c });
      }
      if (last) cands.sort(function (a, b) {
        return (Math.abs(a.r - last.r) + Math.abs(a.c - last.c)) - (Math.abs(b.r - last.r) + Math.abs(b.c - last.c));
      });
      var chosen = null;
      for (var k = 0; k < cands.length; k++) {
        if (existsCompletion(pref, sel.concat([cands[k]]))) { chosen = cands[k]; break; }
      }
      if (chosen) { tryAddTile(chosen.r, chosen.c); return; }
      // 2) Re-route: place the whole typed prefix fresh on the board, so a
      //    wrong early pick never strands the player mid-word.
      var placed = placePrefix(pref);
      if (placed) {
        sel = placed;
        sfx("pick");
        updateHUD();
        return;
      }
      // 3) No placement of this prefix exists: ignore the keystroke.
      return;
    }
  } else if (state === "paused" && (e.key === "p" || e.key === "P" || e.key === "Escape")) {
    resumeGame(); return;
  } else if (state === "title" && e.key === "Enter") {
    startGame("blitz"); return;
  } else if (state === "over" && e.key === "Enter") {
    startGame(mode); return;
  }
  if (e.key === "m" || e.key === "M") toggleMute();
});

// ---------------- submit, cascade, scoring ----------------
function submitWord() {
  if (state !== "playing") return;
  var word = currentWord();
  if (word.length < 3) { shakeTray(); sfx("bad"); clearSelection(); setTrayMessage("Too short — words need 3+ letters", "bad"); return; }
  var low = word.toLowerCase();
  if (!DICT[low]) {
    combo = 0;
    shakeTray(); sfx("bad");
    clearSelection(); updateHUD();
    setTrayMessage("“" + word + "” is not in the dictionary — combo reset", "bad");
    return;
  }
  var gained = scoreWord(word, sel);
  var cells = sel.slice();
  score += gained;
  combo++;
  wordsFound++;
  foundWords.unshift(word);
  if (foundWords.length > 6) foundWords.length = 6;
  if (gained > bestWordScore) { bestWord = word; bestWordScore = gained; }
  var newLevel = Math.floor(score / 150) + 1;
  var leveled = newLevel > level;
  level = newLevel;
  // FX: particles + floating score at the middle of the cleared word.
  var mid = cells[Math.floor(cells.length / 2)];
  var midEl = tileEl(mid.r, mid.c);
  if (midEl) {
    burstAt(midEl);
    floatText(midEl, "+" + gained + (combo >= 2 ? "  COMBO x" + combo : ""));
  }
  // Clear + cascade.
  var cleared = {};
  for (var i = 0; i < cells.length; i++) cleared[cells[i].r + "," + cells[i].c] = true;
  for (var j = 0; j < cells.length; j++) {
    var el = tileEl(cells[j].r, cells[j].c);
    if (el) el.classList.add("clearing");
  }
  sfx("clear");
  sel = [];
  setTimeout(function () {
    for (var c = 0; c < COLS; c++) {
      var stack = [];
      for (var r = ROWS - 1; r >= 0; r--) if (!cleared[r + "," + c]) stack.push(board[r][c]);
      var need = ROWS - stack.length;
      for (var k = 0; k < need; k++) stack.push(newTile(0, c, true));
      for (var r2 = ROWS - 1; r2 >= 0; r2--) board[r2][c] = stack[ROWS - 1 - r2];
    }
    renderBoard();
    updateHUD();
    $("foundBar").innerHTML = foundWords.length
      ? "Recent: " + foundWords.map(function (w) { return "<b>" + w + "</b>"; }).join(" · ")
      : "";
    if (leveled) {
      sfx("level");
      var toast = $("levelToast");
      toast.textContent = "LEVEL " + level + " ★";
      toast.classList.remove("show"); void toast.offsetWidth; toast.classList.add("show");
    }
  }, 260);
  updateHUD();
}
function burstAt(el) {
  var wrap = $("boardWrap");
  var wr = wrap.getBoundingClientRect(), er = el.getBoundingClientRect();
  var cx = er.left - wr.left + er.width / 2, cy = er.top - wr.top + er.height / 2;
  var colors = ["#ffd166", "#ef476f", "#06d6a0", "#b388ff", "#ff9f1c", "#ffffff"];
  for (var i = 0; i < 16; i++) {
    var p = document.createElement("div");
    p.className = "particle";
    p.style.left = cx + "px"; p.style.top = cy + "px";
    p.style.background = colors[i % colors.length];
    var ang = (i / 16) * Math.PI * 2 + Math.random() * 0.6;
    var dist = 46 + Math.random() * 60;
    p.style.setProperty("--dx", Math.cos(ang) * dist + "px");
    p.style.setProperty("--dy", Math.sin(ang) * dist + "px");
    wrap.appendChild(p);
    (function (node) { setTimeout(function () { node.remove(); }, 750); })(p);
  }
}
function floatText(el, text) {
  var wrap = $("boardWrap");
  var wr = wrap.getBoundingClientRect(), er = el.getBoundingClientRect();
  var f = document.createElement("div");
  f.className = "floater";
  f.style.left = (er.left - wr.left + er.width / 2) + "px";
  f.style.top = (er.top - wr.top) + "px";
  f.textContent = text;
  wrap.appendChild(f);
  setTimeout(function () { f.remove(); }, 1050);
}

// ---------------- hint & shuffle (DFS over the dictionary) ----------------
function canPlace(word, r, c, used, path) {
  if (board[r][c].letter !== word[path.length].toUpperCase()) return null;
  var key = r + "," + c;
  if (used[key]) return null;
  used[key] = true;
  path.push({ r: r, c: c });
  if (path.length === word.length) return path.slice();
  for (var dr = -1; dr <= 1; dr++) for (var dc = -1; dc <= 1; dc++) {
    if (dr === 0 && dc === 0) continue;
    var nr = r + dr, nc = c + dc;
    if (nr < 0 || nr >= ROWS || nc < 0 || nc >= COLS) continue;
    var res = canPlace(word, nr, nc, used, path);
    if (res) return res;
  }
  path.pop();
  delete used[key];
  return null;
}
function findWord() {
  // Try longest words first; cap the search so hints stay instant.
  var tries = 0;
  for (var i = 0; i < WORDS_HINT_ORDER.length && tries < 20000; i++) {
    var w = WORDS_HINT_ORDER[i];
    var first = w[0].toUpperCase();
    for (var r = 0; r < ROWS; r++) for (var c = 0; c < COLS; c++) {
      if (board[r][c].letter !== first) continue;
      tries++;
      var path = canPlace(w, r, c, {}, []);
      if (path) return { word: w, path: path };
    }
  }
  return null;
}
// Can a word be completed from the end of pathCells (which already spells
// the word's prefix)? Used to keep keyboard typing on a completable path.
function canCompleteFrom(word, pathCells) {
  var used = {};
  for (var i = 0; i < pathCells.length; i++) used[pathCells[i].r + "," + pathCells[i].c] = true;
  function dfs(r, c, idx) {
    if (idx >= word.length) return true;
    for (var dr = -1; dr <= 1; dr++) for (var dc = -1; dc <= 1; dc++) {
      if (dr === 0 && dc === 0) continue;
      var nr = r + dr, nc = c + dc;
      if (nr < 0 || nr >= ROWS || nc < 0 || nc >= COLS) continue;
      var key = nr + "," + nc;
      if (used[key] || board[nr][nc].letter !== word[idx].toUpperCase()) continue;
      used[key] = true;
      if (dfs(nr, nc, idx + 1)) return true;
      delete used[key];
    }
    return false;
  }
  var last = pathCells[pathCells.length - 1];
  return dfs(last.r, last.c, pathCells.length);
}
function existsCompletion(prefix, pathCells) {
  if (!PREFIXES[prefix.toLowerCase()]) return false;
  var low = prefix.toLowerCase();
  for (var i = 0; i < WORDS.length; i++) {
    if (WORDS[i].indexOf(low) !== 0) continue;
    if (canCompleteFrom(WORDS[i], pathCells)) return true;
  }
  return false;
}
// Find any board path spelling the given prefix (used to re-route keyboard input).
function placePrefix(prefix) {
  var up = prefix.toUpperCase();
  for (var r = 0; r < ROWS; r++) for (var c = 0; c < COLS; c++) {
    if (board[r][c].letter !== up[0]) continue;
    var path = canPlace(up, r, c, {}, []);
    if (path) return path;
  }
  return null;
}
function useHint() {
  if (state !== "playing" || hints <= 0) return;
  var found = findWord();
  if (!found) { setTrayMessage("No word found on this board — try Shuffle!", "bad"); return; }
  hints--;
  clearSelection();
  for (var i = 0; i < found.path.length; i++) {
    (function (cell, idx) {
      setTimeout(function () {
        var el = tileEl(cell.r, cell.c);
        if (el) { el.classList.add("hint"); setTimeout(function () { el.classList.remove("hint"); }, 1600); }
      }, idx * 120);
    })(found.path[i], i);
  }
  setTrayMessage("Hint: a " + found.word.length + "-letter word is glowing…", "good");
  updateHUD();
}
function useShuffle() {
  if (state !== "playing" || shuffles <= 0) return;
  shuffles--;
  var letters = [];
  for (var r = 0; r < ROWS; r++) for (var c = 0; c < COLS; c++) letters.push(board[r][c]);
  for (var i = letters.length - 1; i > 0; i--) {
    var j = Math.floor(rng() * (i + 1));
    var tmp = letters[i]; letters[i] = letters[j]; letters[j] = tmp;
  }
  var k = 0;
  for (var r2 = 0; r2 < ROWS; r2++) for (var c2 = 0; c2 < COLS; c2++) { board[r2][c2] = letters[k++]; board[r2][c2].pop = true; }
  clearSelection();
  renderBoard();
  setTrayMessage("Board shuffled — fresh letters, fresh luck", "good");
  sfx("start");
  updateHUD();
}

// ---------------- timer ----------------
function startTimer() {
  stopTimer();
  lastTickSecond = -1;
  timerId = setInterval(function () {
    if (state !== "playing") return;
    if (mode === "zen") return;
    timeLeft--;
    if (timeLeft <= 10 && timeLeft >= 0 && timeLeft !== lastTickSecond) { lastTickSecond = timeLeft; sfx("tick"); }
    if (timeLeft <= 0) { timeLeft = 0; updateHUD(); endGame(); return; }
    updateHUD();
  }, 1000);
}
function stopTimer() { if (timerId) { clearInterval(timerId); timerId = null; } }

// ---------------- game flow ----------------
function showOnly(id) {
  var ids = ["screenTitle", "screenHow", "screenPause", "screenOver"];
  for (var i = 0; i < ids.length; i++) $(ids[i]).classList.toggle("hidden", ids[i] !== id);
  if (!id) for (var j = 0; j < ids.length; j++) $(ids[j]).classList.add("hidden");
}
function startGame(m) {
  mode = m;
  if (mode === "daily") rng = mulberry32(hashString("wordcascade-daily-" + todayKey()));
  else rng = Math.random;
  state = "playing";
  score = 0; combo = 0; wordsFound = 0; bestWord = ""; bestWordScore = 0;
  level = 1; shuffles = 3; hints = 3; foundWords = [];
  timeLeft = BLITZ_SECONDS;
  buildBoard();
  renderBoard();
  clearSelection();
  $("hud").classList.add("on");
  $("tray").style.display = "block";
  $("boardWrap").style.display = "block";
  $("gameBtns").style.display = "flex";
  $("gameBtns2").style.display = "flex";
  $("foundBar").textContent = "";
  showOnly(null);
  sfx("start");
  startTimer();
  updateHUD();
}
function endGame() {
  state = "over";
  stopTimer();
  dragging = false;
  sfx("over");
  var isBest = score > hiScore;
  if (isBest) {
    hiScore = score;
    try { localStorage.setItem(HI_KEY, String(hiScore)); } catch (e) {}
  }
  $("overTitle").textContent = mode === "zen" ? "Zen session complete" : "Time's up!";
  $("overScore").textContent = String(score);
  $("overSub").textContent = mode === "daily"
    ? "Daily board " + todayKey() + " — come back tomorrow for a fresh grid."
    : (score >= 500 ? "Superb spelling! The board barely stood a chance." : score >= 200 ? "Solid run — the combos are calling." : "Warm-up done. The next board is luckier, promise.");
  $("overWords").textContent = String(wordsFound);
  $("overBest").textContent = bestWord ? bestWord + " (" + bestWordScore + ")" : "—";
  $("overLevel").textContent = String(level);
  $("overHi").textContent = String(hiScore);
  $("overNewBest").textContent = isBest && score > 0 ? "★ New hi-score! ★" : "";
  showOnly("screenOver");
  updateHUD();
}
function pauseGame() {
  if (state !== "playing") return;
  state = "paused";
  showOnly("screenPause");
}
function resumeGame() {
  if (state !== "paused") return;
  state = "playing";
  showOnly(null);
}
function quitToMenu() {
  state = "title";
  stopTimer();
  dragging = false;
  $("hud").classList.remove("on");
  $("tray").style.display = "none";
  $("boardWrap").style.display = "none";
  $("gameBtns").style.display = "none";
  $("gameBtns2").style.display = "none";
  $("foundBar").textContent = "";
  $("titleHi").textContent = String(hiScore);
  showOnly("screenTitle");
}
function toggleMute() {
  muted = !muted;
  $("btnMute").textContent = muted ? "🔇 Muted (M)" : "🔊 Sound (M)";
  $("btnMuteTitle").textContent = muted ? "🔇 Sound off" : "🔊 Sound on";
  if (!muted) tone(660, 0.08, "triangle", 0.08);
}

// ---------------- wiring ----------------
var modeBtns = document.querySelectorAll(".mode-btn");
for (var i = 0; i < modeBtns.length; i++) {
  modeBtns[i].addEventListener("click", function () { startGame(this.dataset.mode); });
}
$("btnHow").addEventListener("click", function () { showOnly("screenHow"); });
$("btnHowClose").addEventListener("click", function () { showOnly("screenTitle"); });
$("btnSubmit").addEventListener("click", submitWord);
$("btnClear").addEventListener("click", clearSelection);
$("btnShuffle").addEventListener("click", useShuffle);
$("btnHint").addEventListener("click", useHint);
$("btnPause").addEventListener("click", pauseGame);
$("btnResume").addEventListener("click", resumeGame);
$("btnRestartPause").addEventListener("click", function () { startGame(mode); });
$("btnMenuPause").addEventListener("click", quitToMenu);
$("btnMute").addEventListener("click", toggleMute);
$("btnMuteTitle").addEventListener("click", toggleMute);
$("btnQuit").addEventListener("click", quitToMenu);
$("btnAgain").addEventListener("click", function () { startGame(mode); });
$("btnMenuOver").addEventListener("click", quitToMenu);
$("dailyDate").textContent = todayKey();
$("titleHi").textContent = String(hiScore);

// Test hooks for the automated play-test (not part of the game UI).
window.__wc = {
  get state() { return state; },
  get mode() { return mode; },
  get score() { return score; },
  get combo() { return combo; },
  get wordsFound() { return wordsFound; },
  get timeLeft() { return timeLeft; },
  get hiScore() { return hiScore; },
  get selection() { return sel.map(function (c) { return [c.r, c.c]; }); },
  boardLetters: function () {
    var out = [];
    for (var r = 0; r < ROWS; r++) { var row = []; for (var c = 0; c < COLS; c++) row.push(board[r][c].letter); out.push(row); }
    return out;
  },
  findWord: findWord,
  isWord: function (w) { return !!DICT[String(w).toLowerCase()]; },
  startGame: startGame,
  endGame: endGame,
  setTimeLeft: function (s) { timeLeft = s; updateHUD(); }
};
})();
</script>
</body>
</html>`;

// ---------------------------------------------------------------------------
// Build: assemble the document and write it out.
// Output is deterministic: same input -> byte-identical index.html.
// ---------------------------------------------------------------------------
function build(): string {
  const html = (GAME_HTML + "\n" + GAME_SCRIPT + GAME_SCRIPT2).replace(
    "__WORDS_JSON__",
    JSON.stringify(WORDS)
  );
  return html;
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || path.join(process.cwd(), "out");
  fs.mkdirSync(outDir, { recursive: true });
  const html = build();
  const outFile = path.join(outDir, "index.html");
  fs.writeFileSync(outFile, html, "utf8");
  console.log("WORD CASCADE built: " + outFile + " (" + html.length + " bytes, " + WORDS.length + " words)");
}

main();
