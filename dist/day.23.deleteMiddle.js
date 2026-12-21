"use strict";
{
    // Problem: Delete the Middle Node of a Linked List
    // node is not a like array, though it's look like array,
    // Linked List, Slow & Fast Pointer
    const head = [1, 3, 4, 7, 1, 2, 6];
    function deleteMiddleNode(head) {
        if (!head)
            return null;
        let slow = head;
        let fast = head;
        let prev = null;
        while (fast !== null && fast.next !== null) {
            prev = slow;
            slow = slow.next;
            fast = fast.next.next;
        }
        prev.next = slow.next;
        return head;
    }
    console.log(deleteMiddleNode(head));
}
