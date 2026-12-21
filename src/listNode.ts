class ListNode {
    val : number;
    next : ListNode | null ;
    constructor (val  :number, next?:ListNode | null){
        this.val = val ?? 0;
        this.next = next ?? null;
    }
}

function addTwoNumbers(l1: ListNode | null, l2: ListNode | null): ListNode | null {
    const dummy = new ListNode(0); 
    let current = dummy ;
    let carry = 0;
    while(l1 !== null || l2 !==null || carry !==0){
        const val1 = l1?.val ?? 0;
        const val2 = l2?.val ?? 0;

        const total = val1 + val2 + carry ;
        carry = Math.floor(total /10);
        const digit = total % 10;

        current.next = new ListNode(digit);
        current = current.next;
        l1 = l1?.next || null;
        l2 = l2?.next || null;
    }
    return dummy.next;
};


const l1 = new ListNode(2, new ListNode(4, new ListNode(3)));
const l2 = new ListNode(5, new ListNode(6, new ListNode(4)));

const result = addTwoNumbers(l1, l2);
console.log(result)