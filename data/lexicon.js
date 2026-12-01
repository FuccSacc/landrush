'use strict';
// Phonotactic furniture for brandable composition. Kept short on purpose:
// the generator's quality comes from the filters, not from a huge table.

const ONSETS = ['b','br','c','cl','cr','d','dr','f','fl','fr','g','gl','gr','h','j','k','kr','l','m','n','p','pl','pr','r','s','sc','sk','sl','sn','sp','st','str','t','th','tr','v','w','z'];
const NUCLEI = ['a','e','i','o','u','ai','au','ea','ee','ei','ia','ie','io','oa','oi','oo','ou','ua','ue','y'];
const CODAS  = ['b','ck','d','f','g','k','l','ld','lk','m','mp','n','nd','ng','nk','nt','p','r','rd','rk','rn','rt','s','sh','sk','st','t','th','x','z'];
const TAILS  = ['ly','o','a','ify','io','era','ora','ova','ado','ika','ex','on','um','us','ora','ary','ery'];

// Words whose look is already brandable if you cut them right.
const CHUNKS = [
  'arc','ark','axe','bale','bark','bay','beck','bell','bine','bloom','bolt','bough','brace','bray','brick','brim','brook','cairn','cask','cedar','chase','cinder','clay','cleft','cliff','cloak','cove','crag','crest','crop','dale','dawn','dale','delve','den','drift','dune','edge','ember','fathom','fern','field','flint','flint','ford','forge','fork','frost','gate','gear','glade','glint','grain','grove','guard','hale','harbor','harrow','hart','haven','hawk','hearth','hedge','helm','hollow','holt','hook','horn','husk','iron','ivy','keen','kern','kestrel','kiln','knot','lark','latch','ledge','lever','loam','loft','lumen','lure','mast','mead','mill','mint','moor','moss','mound','nave','nest','nook','oak','ore','pale','path','peak','pier','pike','pine','plank','plinth','plume','pond','post','prism','quarry','quay','rail','reef','reins','ridge','rill','rind','rise','roam','roost','root','rope','rush','rust','sail','sedge','shale','shed','shoal','shore','sill','silt','slate','slope','soken','span','spar','spire','sprig','sprout','stable','stack','stair','stalk','stang','stem','stone','stook','stoop','stow','strand','stray','stump','sward','sway','tarn','thatch','thicket','thorn','thrift','tide','till','timber','tine','trellis','trend','trestle','trowel','trunk','vale','vane','vault','vein','verge','vine','vise','wake','wale','wand','warp','weald','wedge','weir','welk','wick','wilder','willow','wind','wold','wood','wright','yew','yoke'];

module.exports = { ONSETS, NUCLEI, CODAS, TAILS, CHUNKS };
