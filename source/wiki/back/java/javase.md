---
title: Javase 知识库
collection:
  profile: wiki
  id: java
permalink: wiki/java/javase
---

## Java异常体系
![Java java异常](/images/java异常.jpg)
- Error
  代表的系统级别错误（属于严重问题），也就是说系统一旦出现问题，sun公司会把这些问题封装成Error对象给出来
  （说白了，Error是给sun公司自己用的，不是给我们程序员用的，因此我们开发人员不用管它）
- Exception
  叫异常，它代表的才是我们程序可能出现的问题，所以，我们程序员通常会用Exception以及它的孩子来封装程序出现的问题。
  - 运行时异常：RuntimeException及其子类，编译阶段不会出现错误提醒，运行时出现的异常（如：数组索引越界异常）
  - 编译时异常：编译阶段就会出现错误提醒的。（如：日期解析异常）
### 异常的基本处理
- 抛出异常
  ```text
  方法 throws 异常1，异常2，异常...{
  
  }
    
    ```

- 捕获异常
    ```text
    try{
    // 监视可能出现异常的代码
    }catch(异常类型1 变量){
    
    }catch(异常类型2 变量){
    
    }
    ```
  
    ```java
    public class Expectation {
    public static void main(String[] args) {
    try {
    show();
    } catch (ParseException e) {
    e.printStackTrace();  // 异常的打印
    }
    }
    // throws ParseException 扒出异常 throws Exception
    public static void show() throws ParseException {
    System.out.println("程序开始");
    String str = "2026-12-23 11:12:11";
    SimpleDateFormat sdf = new SimpleDateFormat("yyyy/MM/dd HH:mm:ss");
    Date date = sdf.parse(str);
    }
    }
    ```
### 异常的作用
- 作用一：异常是用来定位程序bug的关键信息。
- 作用二：可以作为方法内部的一种特殊返回值，以便通知上层调用者，方法的执行结果，成功了还是失败了。
### 自定义异常
Java无法为这个世界上全部的问题都提供异常类来代表，如果企业自己的某种问题，想通过异常来表示，以便用异常来管理该问题，那就需要自己来定义异常类了。
- 自定义运行异常
  定义一个异常类继承RuntimeException.
  • 重写构造器。
  • 通过throw new 异常类（xxx）来创建异常对象并抛出。
  特点：编译阶段不报错，运行时才可能出现！提醒不属于激进型。
- 自定义编译异常
  定义一个异常类继承Exception.
  •重写构造器。
  • 通过throw new 异常类（xxx）创建异常对象并抛出。
  特点：编译阶段就报错，提醒比较激进

```java
public class ExceptionDemo1 {
    public static void main(String[] args) {
        try{
            saveAge(300);
        }catch(ItheimaAgeIllegalException e){
            System.out.println(e.getMessage());
            e.printStackTrace();
        }
    }
    public static void saveAge(int age) throws ItheimaAgeIllegalException{
        if(age <1 || age>100){
            throw new ItheimaAgeIllegalException("年龄不合法");
        }else{
            System.out.println("年龄合法");
        }
    }

}

```
```java
public class ItheimaAgeIllegalException  extends Exception{
    public ItheimaAgeIllegalException(){

    }
    public ItheimaAgeIllegalException(String message) {
        super(message);
    }
}

```
### 异常的处理方案
- 方案一：
  底层异常层层往上抛出，最外层捕获异常，记录下异常信息，并响应适合用户观看的信息进行提示。
- 方案二：
  最外层捕获异常后，尝试重新修复该异常。
