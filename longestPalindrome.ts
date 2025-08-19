function longestPalindrome(s: string): string {
    let head = 0;
    let tail = s.length - 1;

    for(let i = 0; i < s.length; i++){
        let headWord = s.charAt(head);
        let tailWord = s.charAt(tail);
        if(headWord === tailWord){
            return s.slice(head,tail+1);
        }
        head++;
        tail--;
    }
    return '';
};