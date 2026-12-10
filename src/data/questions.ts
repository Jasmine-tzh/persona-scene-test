import type { OptionDef, Question } from './types'

const o = (label: string, scores: Record<string, number>): OptionDef => ({ label, scores })
const q = (
  id: string,
  sceneId: string,
  tag: string,
  prompt: string,
  options: OptionDef[],
): Question => ({ id, sceneId, tag, prompt, options })

export const questions: Question[] = [
  q('q01', 'study', '学习工作', '离 deadline 只剩一天，要交的东西还没动。你会？', [
    o('直接开干，冲刺到最后', { 'study.rush': 2, 'time.last': 1 }),
    o('按平时的节奏推进，别慌', { 'study.rock': 2 }),
    o('先拉上队友一起赶', { 'study.co': 2, 'friend.host': 1 }),
    o('先花十分钟把要做的事列清楚', { 'study.order': 2, 'time.block': 1 }),
  ]),
  q('q02', 'study', '学习工作', '接到一个完全没做过的任务，你的第一反应是？', [
    o('先查资料，试几条路', { 'study.scout': 2 }),
    o('先写成清单，拆成步骤', { 'study.order': 2, 'time.early': 1 }),
    o('等有点感觉和灵感再动', { 'study.spark': 2 }),
    o('找几个人搭个班子', { 'study.co': 2 }),
  ]),
  q('q03', 'study', '学习工作', '你提的方案在会上被否了，接下来你会？', [
    o('当场改一版再提', { 'study.rush': 2, 'conflict.straight': 1 }),
    o('回去核对哪里出了问题', { 'study.rock': 2, 'stress.solver': 1 }),
    o('拉相关的人复盘重想', { 'study.co': 2, 'conflict.deal': 1 }),
    o('换个新思路试试', { 'study.scout': 2 }),
  ]),
  q('q04', 'study', '学习工作', '连着几周作业和项目堆在一起，你会？', [
    o('每天推进一点，稳住', { 'study.rock': 2, 'stress.holder': 1 }),
    o('攒到最后一起爆', { 'study.rush': 2 }),
    o('靠一股热情硬撑', { 'study.spark': 2, 'stress.holder': 1 }),
    o('把清单重排一遍，先做最急的', { 'study.order': 2 }),
  ]),
  q('q05', 'study', '学习工作', '小组作业里，你通常是？', [
    o('牵头分工，盯进度', { 'study.co': 2, 'friend.host': 1 }),
    o('把自己最熟那部分做扎实', { 'study.order': 2 }),
    o('负责想创意和方向', { 'study.spark': 2 }),
    o('先把情况摸清再决定做什么', { 'study.scout': 2 }),
  ]),

  q('q06', 'loveAttach', '恋爱依恋', '对方两小时没回你消息，你在干嘛？', [
    o('直接问一句「在忙吗」', { 'love.toward': 2 }),
    o('反复看手机，等一个回响', { 'love.echo': 3 }),
    o('正好干自己的事，晚点再说', { 'love.island': 3 }),
    o('心里有点起伏，但先不说', { 'love.tide': 3 }),
  ]),
  q('q07', 'loveAttach', '恋爱依恋', '关系刚开始升温的时候，你更想？', [
    o('多靠近一点，把喜欢说出来', { 'love.toward': 3 }),
    o('想确认对方到底怎么想', { 'love.echo': 3 }),
    o('先留一块自己的空间', { 'love.island': 3 }),
    o('靠得近一点，又想退半步', { 'love.tide': 3 }),
  ]),
  q('q08', 'loveAttach', '恋爱依恋', '周末约会对方临时取消了，你会？', [
    o('马上改约别的时间', { 'love.toward': 3 }),
    o('心里反复琢磨原因', { 'love.echo': 3 }),
    o('正好按自己的安排过', { 'love.island': 2 }),
    o('说下次再约，照常过日子', { 'love.harbor': 3 }),
  ]),
  q('q09', 'loveAttach', '恋爱依恋', '你更需要对方给你的是？', [
    o('明确的表达和回应', { 'love.toward': 2, 'love.echo': 1 }),
    o('稳定地在场，不用多说', { 'love.harbor': 3 }),
    o('不打扰的空间', { 'love.island': 3 }),
    o('想靠近就靠近、想退就退的自由', { 'love.tide': 2 }),
  ]),
  q('q10', 'loveAttach', '恋爱依恋', '刚吵完架，你的下一步是？', [
    o('主动开口把话说清', { 'love.toward': 2, 'conflict.straight': 2 }),
    o('等对方先给个回应', { 'love.echo': 3 }),
    o('先一个人待一会', { 'love.island': 3 }),
    o('一会儿想靠近，一会儿想躲', { 'love.tide': 3 }),
  ]),

  q('q11', 'seven', '七宗罪', '刷到同龄人晒成绩、晒 offer，你心里第一下是？', [
    o('有点发紧，想赢回来', { 'seven.pride': 3 }),
    o('忍不住比较，有点酸', { 'seven.envy': 3 }),
    o('有点火，想吐槽两句', { 'seven.wrath': 2 }),
    o('算了，先躺一会', { 'seven.sloth': 3 }),
  ]),
  q('q12', 'seven', '七宗罪', '朋友聚餐让你点单，你会？', [
    o('点得体面点，别显得寒酸', { 'seven.pride': 2 }),
    o('看别人点什么，跟着来', { 'seven.envy': 2 }),
    o('想吃爽，多来几样', { 'seven.glut': 3 }),
    o('看到别人发的图就馋了，也想吃', { 'seven.crush': 2, 'seven.glut': 1 }),
  ]),
  q('q13', 'seven', '七宗罪', '群里有人把你的功劳说成他的，你会？', [
    o('当场顶回去', { 'seven.wrath': 3 }),
    o('心里记下，之后用结果赢回来', { 'seven.pride': 3 }),
    o('忍不住跟别人比比谁更被认可', { 'seven.envy': 3 }),
    o('算了，不费这个劲', { 'seven.sloth': 3 }),
  ]),
  q('q14', 'seven', '七宗罪', '深夜刷到一个很对味的人或内容，你会？', [
    o('多看几眼，甚至想认识', { 'seven.crush': 3 }),
    o('先存起来，慢慢看', { 'seven.hoard': 3 }),
    o('想立刻拥有同款', { 'seven.glut': 2 }),
    o('刷完就翻篇', { 'seven.sloth': 3 }),
  ]),
  q('q15', 'seven', '七宗罪', '大促页面跳出来，你的手会？', [
    o('先囤一波，反正以后用得上', { 'seven.hoard': 3, 'buy.stock': 1 }),
    o('看看别人都买了什么', { 'seven.envy': 2 }),
    o('挑点好吃的犒劳自己', { 'seven.glut': 3 }),
    o('太贵了，算了', { 'seven.sloth': 2, 'buy.value': 1 }),
  ]),

  q('q16', 'dark', '黑暗人格', '有个名额要争，你会先？', [
    o('先把各方利益算清楚', { 'dark.chess': 3 }),
    o('直接开口争取', { 'dark.blade': 3 }),
    o('先定节奏，把流程握在手里', { 'dark.holder': 3 }),
    o('试探一下口风再动', { 'dark.tester': 2 }),
  ]),
  q('q17', 'dark', '黑暗人格', '有人踩到你的边界，你会？', [
    o('当场怼回去', { 'dark.blade': 3 }),
    o('不动声色，看他下一步', { 'dark.watcher': 3 }),
    o('用一句话试他什么态度', { 'dark.tester': 3 }),
    o('拉开距离，不再深交', { 'dark.distant': 3 }),
  ]),
  q('q18', 'dark', '黑暗人格', '小组里你更常做的是？', [
    o('定节奏、定分工', { 'dark.holder': 3 }),
    o('把关键的账算清楚', { 'dark.chess': 3 }),
    o('冷静旁观，看清局面', { 'dark.watcher': 2 }),
    o('少卷入，做完自己那份', { 'dark.distant': 2 }),
  ]),
  q('q19', 'dark', '黑暗人格', '下面哪样你最不愿意让人知道？', [
    o('自己真正的打算', { 'dark.chess': 3 }),
    o('自己什么时候会炸', { 'dark.blade': 3 }),
    o('自己心里的判断', { 'dark.watcher': 2 }),
    o('自己的私事', { 'dark.distant': 3 }),
  ]),

  q('q20', 'cat', '猫系', '专注被人打断时，你第一反应是？', [
    o('冷脸，但不说', { 'cat.shadow': 2 }),
    o('黏过去，让对方陪我一会', { 'cat.cloud': 3 }),
    o('干脆躺平刷会手机', { 'cat.orange': 3 }),
    o('直接说不喜欢被打断', { 'cat.siam': 3 }),
  ]),
  q('q21', 'cat', '猫系', '被拉去一个都不熟的场合，你会？', [
    o('找个角落先观察', { 'cat.night': 3 }),
    o('找个人贴着聊', { 'cat.siam': 3 }),
    o('舒服地吃吃喝喝', { 'cat.orange': 3 }),
    o('自己安排自己的，不硬融', { 'cat.shadow': 2 }),
  ]),
  q('q22', 'cat', '猫系', '关系里你默认的距离是？', [
    o('贴身黏着才安心', { 'cat.cloud': 3 }),
    o('各玩各的，但要在同一屋', { 'cat.shadow': 3 }),
    o('松弛点，舒服最重要', { 'cat.orange': 3 }),
    o('有一块谁都不能进的领地', { 'cat.night': 3 }),
  ]),

  q('q23', 'dog', '犬系', '出门旅行前，你更像？', [
    o('攻略列到小时，心里才踏实', { 'dog.herder': 3 }),
    o('到哪都热情打招呼', { 'dog.sunny': 3 }),
    o('自己拿主意，不跟团', { 'dog.shiba': 3 }),
    o('先看住同行的人别走丢', { 'dog.guard': 3 }),
  ]),
  q('q24', 'dog', '犬系', '朋友出了麻烦，你会？', [
    o('冲到前面先挡住', { 'dog.guard': 3 }),
    o('陪着一起想办法', { 'dog.sunny': 3 }),
    o('按自己的判断给建议', { 'dog.shiba': 3 }),
    o('先看情况，需要我再上', { 'dog.field': 3 }),
  ]),
  q('q25', 'dog', '犬系', '团队里你更常是？', [
    o('把计划排好', { 'dog.herder': 3 }),
    o('把气氛带暖', { 'dog.sunny': 3 }),
    o('提出自己的方案', { 'dog.shiba': 3 }),
    o('别人怎么定我怎么配合', { 'dog.field': 3 }),
  ]),

  q('q26', 'breakup', '分手后', '分手第一周，你会先？', [
    o('把聊天记录、照片清干净', { 'break.clean': 3 }),
    o('反复想是哪里出了问题', { 'break.replay': 3 }),
    o('把东西收起来，不碰', { 'break.seal': 3 }),
    o('立刻给自己排满新计划', { 'break.shift': 3 }),
  ]),
  q('q27', 'breakup', '分手后', '一个月后，你的状态更接近？', [
    o('已经往前走了', { 'break.clean': 3 }),
    o('还在分析原因', { 'break.replay': 3 }),
    o('不提，但偶尔翻看', { 'break.seal': 3 }),
    o('感觉自己长大了一点', { 'break.grow': 3 }),
  ]),
  q('q28', 'breakup', '分手后', '你的恢复方式更像？', [
    o('投入新目标，用忙填满', { 'break.shift': 3 }),
    o('把这段想明白，变成经验', { 'break.grow': 3 }),
    o('先关起来，慢慢消化', { 'break.seal': 2, 'break.slow': 1 }),
    o('当下没事，过一阵才突然难受', { 'break.slow': 3 }),
  ]),

  q('q29', 'loveRole', '恋爱角色', '恋爱里你更常？', [
    o('定方向、排行程', { 'role.helm': 3 }),
    o('记着对方吃喝起居', { 'role.nest': 3 }),
    o('一起玩、一起试新东西', { 'role.play': 3 }),
    o('需要对方明确回应才安心', { 'role.echo': 3 }),
  ]),
  q('q30', 'loveRole', '恋爱角色', '对方情绪很低，你会？', [
    o('直接安排解决办法', { 'role.helm': 3 }),
    o('照顾吃住，陪着', { 'role.nest': 3 }),
    o('观察他需要什么再说', { 'role.star': 3 }),
    o('给空间，让他自己待会', { 'role.solo': 3 }),
  ]),
  q('q31', 'loveRole', '恋爱角色', '你需要对方的时候，会？', [
    o('直接说「我现在需要你」', { 'role.echo': 3 }),
    o('自己先处理，不太开口', { 'role.solo': 3 }),
    o('拉他一起做点什么', { 'role.play': 3 }),
    o('安静待着，感觉得到就行', { 'role.star': 3 }),
  ]),

  q('q32', 'literary', '文学原型', '你更想成为故事里的谁？', [
    o('独自破案的侦探', { 'lit.detective': 3 }),
    o('收集故事的旅店老板', { 'lit.innkeeper': 3 }),
    o('守着远方的骑士', { 'lit.knight': 3 }),
    o('在城市里乱走的漫游者', { 'lit.flaneur': 3 }),
  ]),
  q('q33', 'literary', '文学原型', '你手机里存得最多的是？', [
    o('旧照片和旧信', { 'lit.letters': 3 }),
    o('随手记下的观察', { 'lit.gardener': 3 }),
    o('路上随手拍的碎片', { 'lit.flaneur': 3 }),
    o('推理、解谜类的东西', { 'lit.detective': 3 }),
  ]),
  q('q34', 'literary', '文学原型', '遇到一件需要有人出手的事，你会？', [
    o('先自己扛，去解决', { 'lit.knight': 3 }),
    o('先看细节，看谁需要帮', { 'lit.gardener': 3 }),
    o('先打听清楚来龙去脉', { 'lit.innkeeper': 3 }),
    o('先记下来，慢慢整理', { 'lit.letters': 3 }),
  ]),

  q('q35', 'travel', '旅行', '出发前你更接近？', [
    o('攻略做到小时级', { 'travel.plan': 3 }),
    o('只订第一晚，其他随缘', { 'travel.drift': 3 }),
    o('先把预算算清楚', { 'travel.budget': 3 }),
    o('专挑没试过的玩法', { 'travel.new': 3 }),
  ]),
  q('q36', 'travel', '旅行', '到了目的地，你？', [
    o('按攻略一项项走', { 'travel.plan': 3 }),
    o('看到什么拍什么，打卡留念', { 'travel.stamp': 3 }),
    o('找个地方待透，慢慢泡', { 'travel.deep': 3 }),
    o('随便走，走哪算哪', { 'travel.drift': 3 }),
  ]),
  q('q37', 'travel', '旅行', '旅行里花钱这件事，你更？', [
    o('严格记账，按预算来', { 'travel.budget': 3 }),
    o('新鲜体验优先，值就花', { 'travel.new': 3 }),
    o('该拍的拍，该买的纪念品买', { 'travel.stamp': 3 }),
    o('一整天只做一件事也值', { 'travel.deep': 3 }),
  ]),

  q('q38', 'groupChat', '群聊', '群里突然冷场，你会？', [
    o('抛个话题把场子热起来', { 'chat.starter': 3 }),
    o('默默看着，不说话', { 'chat.lurker': 3 }),
    o('丢个表情包', { 'chat.emoji': 3 }),
    o('转去私聊那个熟人', { 'chat.dm': 3 }),
  ]),
  q('q39', 'groupChat', '群聊', '群消息 99+，你会？', [
    o('挑重点，认真回一段长文', { 'chat.essay': 3 }),
    o('快速刷一遍就算', { 'chat.lurker': 3 }),
    o('用表情回应一下', { 'chat.emoji': 3 }),
    o('直接设免打扰', { 'chat.quiet': 3 }),
  ]),
  q('q40', 'groupChat', '群聊', '被拉进一个新群，你会？', [
    o('先自我介绍，起个头', { 'chat.starter': 3 }),
    o('先潜水，看大家在聊什么', { 'chat.lurker': 3 }),
    o('私聊熟人打听情况', { 'chat.dm': 3 }),
    o('设免打扰，需要再看', { 'chat.quiet': 2, 'chat.essay': 1 }),
  ]),

  q('q41', 'stress', '压力应对', '事情全堆在一起，你会先？', [
    o('列清单，一件件拆开', { 'stress.solver': 3, 'time.reset': 1 }),
    o('先躲一会，等没那么慌', { 'stress.avoider': 3 }),
    o('找人说说，先吐出来', { 'stress.talker': 3 }),
    o('硬撑着往下干', { 'stress.holder': 3 }),
  ]),
  q('q42', 'stress', '压力应对', '领导临时又加了一件活，你会？', [
    o('立刻重排优先级', { 'stress.solver': 3, 'time.reset': 1 }),
    o('先放着，等风头过去', { 'stress.avoider': 3 }),
    o('找人分担一点', { 'stress.talker': 3, 'study.co': 1 }),
    o('先睡一觉，明天再说', { 'stress.restart': 3 }),
  ]),
  q('q43', 'stress', '压力应对', '压力大的时候，你身体最先有反应的是？', [
    o('睡不好，但还是继续干', { 'stress.holder': 3 }),
    o('想逃开，先不面对', { 'stress.avoider': 2 }),
    o('特别想找人说话', { 'stress.talker': 3 }),
    o('去做别的事分心', { 'stress.diverter': 3 }),
  ]),
  q('q44', 'stress', '压力应对', '考完或交完那一刻，你会？', [
    o('先睡一觉，重启再来', { 'stress.restart': 3 }),
    o('复盘整个过程', { 'stress.solver': 3 }),
    o('找人吃一顿，说个痛快', { 'stress.talker': 3 }),
    o('立刻投入下一件事', { 'stress.diverter': 3 }),
  ]),

  q('q45', 'consume', '消费', '买电脑或手机，你会？', [
    o('参数评测对比一周', { 'buy.research': 3 }),
    o('看眼缘，喜欢就下单', { 'buy.vibe': 3 }),
    o('比价，找最优性价比', { 'buy.value': 3 }),
    o('够用就行', { 'buy.minimal': 3 }),
  ]),
  q('q46', 'consume', '消费', '逛商场时，你更容易？', [
    o('被店里的氛围打动', { 'buy.atmos': 3 }),
    o('只买清单上的', { 'buy.minimal': 3 }),
    o('看到打折就想多囤', { 'buy.stock': 3 }),
    o('仔细看参数和成分', { 'buy.research': 3 }),
  ]),
  q('q47', 'consume', '消费', '购物车里放了很久的东西，你会？', [
    o('等到最低价再买', { 'buy.value': 3 }),
    o('心动就买，不等了', { 'buy.vibe': 3, 'buy.atmos': 1 }),
    o('凑单一起囤', { 'buy.stock': 3 }),
    o('删掉，其实不需要', { 'buy.minimal': 3 }),
  ]),

  q('q48', 'content', '内容审美', '你更容易被什么留住？', [
    o('深度长文和纪录片', { 'content.deep': 3 }),
    o('说到心里去的话', { 'content.resonate': 3 }),
    o('三分钟就给爽点', { 'content.quick': 3 }),
    o('好看的东西先收藏', { 'content.collect': 3 }),
  ]),
  q('q49', 'content', '内容审美', '刷到一条干货，你会？', [
    o('马上用起来', { 'content.useful': 3 }),
    o('先存起来，慢慢看', { 'content.collect': 3 }),
    o('看别人怎么用', { 'content.browse': 3 }),
    o('顺着源头挖下去', { 'content.deep': 3 }),
  ]),
  q('q50', 'content', '内容审美', '你更常因为什么点开一条内容？', [
    o('这句说到我了', { 'content.resonate': 3 }),
    o('开头就够爽', { 'content.quick': 3 }),
    o('看起来能用上', { 'content.useful': 3 }),
    o('随手点开看看', { 'content.browse': 3 }),
  ]),

  q('q51', 'friend', '朋友', '朋友开口借钱，你会？', [
    o('先问清用途和还款再说', { 'friend.boundary': 3 }),
    o('直接借，先帮他过这关', { 'friend.rescuer': 3 }),
    o('拉个群，一起商量办法', { 'friend.host': 3 }),
    o('先听完他的处境再决定', { 'friend.listener': 3 }),
  ]),
  q('q52', 'friend', '朋友', '朋友半夜情绪崩了，你会？', [
    o('立刻出门去陪', { 'friend.rescuer': 3 }),
    o('电话听到他睡着', { 'friend.listener': 3 }),
    o('用玩笑把他逗回来', { 'friend.roast': 3 }),
    o('陪着，但不超过我能给的范围', { 'friend.companion': 2, 'friend.boundary': 1 }),
  ]),
  q('q53', 'friend', '朋友', '朋友聚会谁组织？', [
    o('基本是我发起', { 'friend.host': 3 }),
    o('别人叫我就到', { 'friend.companion': 3 }),
    o('负责吐槽和活跃气氛', { 'friend.roast': 3 }),
    o('只跟熟的那几个待着', { 'friend.boundary': 3 }),
  ]),

  q('q54', 'ai', 'AI 协作', '让 AI 帮你写东西，你会？', [
    o('把要求和格式一次写清', { 'ai.commander': 3 }),
    o('先随便聊两句，再慢慢改', { 'ai.iterater': 3 }),
    o('先让它给几个方案', { 'ai.planner': 3 }),
    o('直接让它开写，有问题再说', { 'ai.runner': 3 }),
  ]),
  q('q55', 'ai', 'AI 协作', 'AI 给的结果不对，你会？', [
    o('指出具体问题，让它重写', { 'ai.reviewer': 3 }),
    o('换个说法再试一次', { 'ai.iterater': 3 }),
    o('多试几个版本对比', { 'ai.experimenter': 3 }),
    o('自己动手改，快一点', { 'ai.reviewer': 1, 'ai.runner': 2 }),
  ]),
  q('q56', 'ai', 'AI 协作', '你用 AI 更像？', [
    o('一次说清需求，少来回', { 'ai.commander': 3 }),
    o('先看整体方案再决定', { 'ai.planner': 3 }),
    o('多开几个对比着用', { 'ai.experimenter': 3 }),
    o('每一步都检查一遍', { 'ai.reviewer': 3 }),
  ]),

  q('q57', 'conflict', '冲突', '当面被否定，你会？', [
    o('当场把理由说清', { 'conflict.straight': 3 }),
    o('先缓和气氛，回头再谈', { 'conflict.buffer': 3 }),
    o('先避开，不想正面撞', { 'conflict.dodge': 3 }),
    o('找个双方都能接受的折中', { 'conflict.deal': 3 }),
  ]),
  q('q58', 'conflict', '冲突', '室友的生活习惯影响到你，你会？', [
    o('直接提出来', { 'conflict.straight': 3 }),
    o('先说点好话再提', { 'conflict.buffer': 3 }),
    o('忍着，尽量避开', { 'conflict.dodge': 3 }),
    o('一起定个规则', { 'conflict.deal': 2, 'conflict.record': 1 }),
  ]),
  q('q59', 'conflict', '冲突', '工作里被抢了功劳，你会？', [
    o('把过程记录留好', { 'conflict.record': 3 }),
    o('当场说清楚', { 'conflict.straight': 3 }),
    o('先冷下来，之后再谈', { 'conflict.cool': 3 }),
    o('找人协调一下', { 'conflict.deal': 3 }),
  ]),
  q('q60', 'conflict', '冲突', '冲突过去之后，你更常？', [
    o('把过程记下来复盘', { 'conflict.record': 3 }),
    o('过两天再谈一次', { 'conflict.cool': 3 }),
    o('主动找个台阶', { 'conflict.buffer': 3 }),
    o('不再提，翻篇', { 'conflict.dodge': 3 }),
  ]),

  q('q61', 'time', '时间管理', '一周开始时，你会？', [
    o('提前排好，尽量早做完', { 'time.early': 3 }),
    o('留大块时间做主线', { 'time.block': 3 }),
    o('见缝插针，有空就推进', { 'time.bits': 3 }),
    o('先干最急的，其他压后', { 'time.last': 3 }),
  ]),
  q('q62', 'time', '时间管理', '计划被打乱了，你会？', [
    o('立刻重排一份新的', { 'time.reset': 3 }),
    o('按原计划硬推', { 'time.block': 2 }),
    o('随它去，想到什么做什么', { 'time.random': 3 }),
    o('干脆压到最后再说', { 'time.last': 2 }),
  ]),
  q('q63', 'time', '时间管理', '你有完整的两小时，会？', [
    o('专心做一件难事', { 'time.block': 3 }),
    o('处理一堆零碎事', { 'time.bits': 3 }),
    o('提前把后面的事做掉', { 'time.early': 3 }),
    o('想到什么做什么', { 'time.random': 3 }),
  ]),
]

export const TOTAL_QUESTIONS = questions.length

export const questionById = (id: string) => questions.find((item) => item.id === id)
