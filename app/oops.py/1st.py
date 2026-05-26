def palin(s):
    count=0
    for i in range(len(s)):
        if s[i]=="a":
            count+=1
        elif s[i]=="e":
            count+=1
        elif s[i]=="i":
            count+=1
        elif s[i]=="o":
            count+=1
        elif s[i]=="u":
            count+=1
        
    return count
s="hello world"
print(palin(s))