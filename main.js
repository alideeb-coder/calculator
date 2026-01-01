let body=document.body,main=document.createElement('div'),calc=document.createElement('div');
main.style.display='flex';
main.style.alignItems='center';
main.style.justifyContent='center';
main.style.flexDirection='column';
main.appendChild(calc)
calc.style.background='rgb(61 61 61 / 78%)';
calc.style.padding='15px';
body.appendChild(main);
body.style.background='#888';
main.style.marginTop='40px';
calc.style.borderRadius='10px';
calc.style.boxShadow='1px 1px 1px rgba(0, 0, 0, 0.4)';
let input=document.createElement('input');
input.style.width='265px';
input.style.height='40px';
input.style.marginBottom='20px';
input.style.border='none';
input.style.borderRadius='10px';
input.style.background='rgb(61 61 61 / 78%)';
input.style.color='white';
input.style.fontSize='20px';
input.placeholder='enter your calculation';
input.style.outline='none';
onload=function(){
    input.focus();
}
calc.appendChild(input);
function calculation(arr){
    arr='('+arr+')';
    let position=[],final_ans=0;
    const mp=new Map();
    for(let i=0;i<arr.length;i++)
    {
        if(arr[i]==='(')position.push(i);
        else if(arr[i]===')')
        {
            if(position.length===0)return "error math";
            let lst=position[position.length-1];
            position.pop();
            let nums=[],num='',lst_op=[],ans=0;
            for(let o=lst+1;o<i;o++)
            {
                if(arr[o]==='(')
                {
                    let pos=-2;
                    for(let j=i;j>o;j--)if(mp.has(JSON.stringify([o,j]))){pos=j;break;}
                    if(pos!=-2){
                    let c=mp.get(JSON.stringify([o,pos]));
                    if(arr[o-1]==='t')c=math.sqrt(c);
                    else if(arr[o-1]==='n')c=math.sin(c);
                    else if(arr[o-1]==='s')c=math.cos(c);
                    nums.push(c);
                    o=pos;continue;}
                }
                if(arr[o]==='('|arr[o]===')'|arr[o]==='s'|arr[o]==='i'|arr[o]==='n'|arr[o]==='c'
                    |arr[o]==='o'|arr[o]==='q'|arr[o]==='r'|arr[o]==='t'
                )continue;
                if(isNaN(arr[o]))lst_op.push(arr[o]),nums.push(+num),num='';
                else num+=arr[o];
            }
            if(num!='')nums.push(+num);
            let nums_new=[],op_new=[];
            for(let j=0;j<lst_op.length;j++){
                if(lst_op[j]==='*')nums[j+1]*=nums[j];
                else if(lst_op[j]==='/')nums[j+1]/=nums[j];
                else if(lst_op[j]==='%')nums[j+1]%=nums[j];
                else if(lst_op[j]==='^')
                {
                    let n=nums[j];
                    for(let i=1;i<=nums[j+1];i++)n*=nums[j];
                    nums[j+1]=n;
                }
                else op_new.push(lst_op[j]),nums_new.push(nums[j]);
                if(j==lst_op.length-1)nums_new.push(nums[j+1]);
                
            }
            if(lst_op.length==0)nums_new=nums;
            for(let j=0;j<op_new.length;j++)
            {
                if(op_new[j]==='+')nums_new[j+1]+=nums_new[j];
                else nums_new[j+1]=nums_new[j]-nums_new[j+1];
            }
            ans+=nums_new[nums_new.length-1];
            mp.set(JSON.stringify([lst,i]),ans);
            final_ans=ans;
        }
    }
    return final_ans;
}
function btn(x,y,tr){
    let element=document.createElement('bottun');
    element.appendChild(document.createTextNode(x));
    element.style.width='50px';
    element.style.height='50px';
    element.style.border='none'
    element.style.borderRadius='10px';
   if(!tr) element.style.background='#444';
   else element.style.background='#d1d40466';
    element.style.color='white';
    element.style.margin='0px 5px 0px 0px';
    element.style.display='flex';
    element.style.alignItems='center';
    element.style.justifyContent='center';
    element.style.cursor='pointer';
    element.onmousemove=function(){
        element.style.background='#0061b6';
        element.style.transitionDuration='0.3s';
    }
     element.onmouseout=function(){
         if(!tr) element.style.background='#444';
   else element.style.background='#d1d40466';
        element.style.transitionDuration='0.3s';
    }
    element.value=x;
    if(x=='pow')element.value='^';
    element.addEventListener('click',function(){
        input.focus();
        if(element.value==='C')input.value='';
        else if(element.value==='del')input.value=input.value.substr(0,input.value.length-1);
        else if(element.value==='=')
        {
            let num=calculation(input.value);
            input.value=num;
        }
        else input.value+=element.value;
    });
    y.appendChild(element);
}
function line(...arr){
    let head=document.createElement('div');
    for(let i=0;i<5;i++){
        
        if((con===0 & arr[i]!=='sin(')| i===4)btn(arr[i],head,1);
        else btn(arr[i],head,0);
    }
    con++;
    head.style.margin='0px 0px 5px 0px';
    head.style.display='flex';
    calc.appendChild(head);
}
var con=0;
line('sin(','C','del','%','/');
line('cos(','7','8','9','*');
line( 'sqrt(','4','5','6','-');
line('pow','1','2','3','+');
line('(',')','0','.','=');
input.addEventListener('keypress',function(event){
    if(event.key==='Enter'| event.key==='=')input.value=calculation(input.value);
})