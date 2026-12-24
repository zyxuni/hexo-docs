---
title: Java 知识库
collection:
  profile: wiki
  id: java
permalink: wiki/java/
---

[//]: # ({% toc wiki:java 全部章节 open:true %})

## 安装

使用`homebrew`安装`SDKMAN`**控制j**ava版本

**初始化**sdkman

```bash
curl -s "https://get.sdkman.io" | bash
```

**验证事都安装成功**

```bash
sdk version
```

**查看可安装的JDK版本**

```bash
sdk list java
```

**安装21版本**

```bash
# 推荐 Java 21 LTS
sdk install java 21.0.13.1.2-amzn

# 或者 Java 17 LTS
sdk install java 17.0.21.1.2-amzn
```

**查看当前使用的java版本**

```bash
sdk current java
```

**设置默认版本**

```bash
sdk default java 21.0.13.1.2-amzn
```

**切换java版本**

```bash
sdk use java 21全称(或者输入21按tab补全)
```

**查看版本**

java是高级语言，计算机底层硬件不能识别这些语言，必须先通过**javac编译工具**进行翻译，然后通过j**ava执行工具执行**才可以驱动机器干活

```bash
## 查看是否安装成功
javac 

## 查看版本
javac -version
```
![Java 数据类型](/images/JDK.jpg)

- JVM：java虚拟机，真正运行java程序的地方
- 核心类库：java自己写好的程序，给程序员自己的程序调用的
- JRE：java的运行环境
- JDK：java开发工具（包括上面所有）

新版本的jdk会帮我门配置path，旧版本不会

windows版本要配置path路径（\bin）方便让我们在任何地方使用 java,JAVA_HOME是告诉操作系统java的地址（\bin的上一层）

## 命令行执行.java文件

**1. `javac` 编译**

bash

```
javac Hello.java
```

生成 `Hello.class`。

**2. `java` 执行**

bash

```
java Hello
```

注意写的是**类名** `Hello`，不是 `Hello.class`，也不带 `.java`。

**3. `javap` 反汇编**

bash

```
javap Hello.class
# 或
javap -c Hello.class   # 显示字节码指令
javap -p Hello.class   # 显示 private 成员
```

它把 `.class` 里的字节码反汇编成可读的指令/签名，**不是把字节码还原成 Java 源码**。

## idea安装与破解

这里安装包
<a href="/hexo-docs/downloadBag/jetbrains-crack-toolbox_2.3.0_universal.dmg" download>下载安装包</a>

## ASCII码表

ASCII（American Standard Code for Information Interchange）用 0~127 表示 128 个字符：

| **范围** | **内容** |
| --- | --- |
| 0~31 | 控制字符（换行 `\n`=10、回车 `\r`=13、制表 `\t`=9 等） |
| 32 | 空格 `' '` |
| 48~57 | 数字 `'0'`~`'9'` |
| 65~90 | 大写字母 `'A'`~`'Z'` |
| 97~122 | 小写字母 `'a'`~`'z'` |
| 其余 | 标点符号、运算符等 |

## java数据类型

分为基本数据类型和引用数据类型。

**基本数据类型：**

![Java 数据类型](/images/java数据类型.jpg)

**引用数据类型**

- 字符串

## 方法

```java
// 修饰符 返回值类型 方法名（形参列表）{
// 	方法代码（需要执行的功能代码）；
// 	return 返回值；
// }

 /*
   * 修饰符： public static
   * 返回值类型： void
   * 方法名： print3HelloWorld
   * 参数列表： 无
   * */
  public static void print3HelloWorld(){
      System.out.println("hello world!");
      System.out.println("hello world!");
      System.out.println("hello world!");
  }
```

### 方法重载

方法重载只关心方法名称相同，形参列表不同（类型不同，个数不同，顺序不同），其他无所谓

```java
public static void print3HelloWorld(String name){
    System.out.println("hello "+name+"!");
    System.out.println("hello "+name+"!");
    System.out.println("hello "+name+"!");
}
public static void print3HelloWorld(String name,int age){
    System.out.println("hello "+name+" , your age is "+age+"!");
    System.out.println("hello "+name+" , your age is "+age+"!");
    System.out.println("hello "+name+" , your age is "+age+"!");
}
```

## 类型转换

**自动类型转换：**

类型范围小的变量，可以直接赋值给类型范围大的变量

```text
byte → short → int → long → float → double
              ↑
            char
```

**强制类型转换：**

```text
目标类型 变量名 = (目标类型) 源变量;
```

```java
double d = 3.99;
int i = (int) d;          // 3，小数部分直接截断，不四舍五入

long l = 1000L;
int i2 = (int) l;         // 1000

int big = 300;
byte b = (byte) big;      // 44，溢出（300 超出 byte 范围，按模截断）
```

- **自动提升（小→大）**：`int i = 10; long l = i;` 不需要强转。
- **强制转换（大→小）**：`long l = 100L; int i = (int) l;` 需要强转。

### **常见转换规则**

强制转换可能造成数据（丢失）溢出，浮点型转成整型，直接丢失小数部分，保留整数部分返回。

| **转换** | **结果** |
| --- | --- |
| `double/float → int/long` | 截断小数部分，不需要四舍五入 |
| `int → byte/short` | 超出范围时按低位截断（溢出） |
| `char → int` | 得到 Unicode 码值 |
| `int → char` | 得到对应字符（需在 char 范围） |
| `boolean` | **不能**与任何数值类型互转 |

## 表达式的自动类型提升

- 在表达式中，小范围类型的变量，会自动转换成表达式中较大范围的类型，再参与运算。

```text
**byte、short、char** → int → long → float → double
```

**注意事项：**

- 表达式的最终结果类型由表达式的最高类型决定
- 在表达式中，byte、short、char是直接转换成int类型参与运算的。

## switch注意事项

表达式类型只能是byte、short、int、String不支持double、float、long

## clas类

### javabean实体类

什么是**实体类？**

**要求一：** 类中的成员变量全部是由，并提供public修饰的getter和setter方法

**要求二：**类中需要提供一个无参数构造器，有参数构造器可选。

**实体类的基本作用？**

创建它的对象，存取数据（封装数据）。

**实体类有啥应用场景？**

实体类的对象只负责数据存取，而对数据的业务处理交给其他类的对象来完成，以实现数据和数据业务处理相分离。

```java

// 数据对象
public class Student {
    private String name;
    private int age;
    private double chinese;
    private double math;

   // getter 和 setter 方法
}

```

```java
public class StudentOperator {
    private Student s;
	   public StudentOperator(Student s){
		   this.s = s;
	   }
	   
	   // 打印总成绩方法
	   // 打印平均成绩方法
}

```

### 构造器

构造器：是一种特殊方法，不能写返回值类型，名称必须是类名，就是构造器。、

构造器的作用：创建对象的时候，对象会立即自动去调用构造器，对对象的成员变量进行初始化

构造器的分类：

- 无参数构造器：默认的构造器，如果没有定义任何构造器，编译器会自动提供一个无参数构造器
- 有参数构造器：需要自己定义，有参数构造器可以重载

```java
public class Student {
    /*
        构造器：是一种特殊方法，不能写返回值类型，名称必须是类名，就是构造器
        构造器的作用：创建对象的时候，对象会立即自动去调用构造器，对对象的成员变量进行初始化
        构造器的分类：
            无参数构造器：默认的构造器，如果没有定义任何构造器，编译器会自动提供一个无参数构造器
            有参数构造器：需要自己定义，有参数构造器可以重载
     */
    public Student() {
        System.out.println("无参数构造器");
    }
    // 重载
    public Student(String name) {
        System.out.println(" you参数构造器" + name);
    }
    public void print(){
        /*
            this 是一个变量，用在方法中，用于拿到当前对象
            哪个对象调用这个方法，this就指向哪个对象
            this主要用来解决：变量名称冲突问题
        */
        // 这个this是这个对象的地址
        System.out.println(this);
    }
}
```

- 静态变量（类变量）

  静态变量的定义方式是在类中使用 **static** 关键字修饰变量，通常也称为类变量.


### static关键字

叫静态，可以修饰成员变量、成员方法。

**成员变量按照有无static修饰分为两种：**

- 静态变量（类变量）

  属于类，在计算机里只有一份，会被类的全部对象共享

  `类名.静态变量` 推荐使用，`对象名.静态变量` 可以但是不推荐使用。

- 实例变量（对象的变量）

  属于每个对象（实例）的。`对象名.实例变量`


**同一个类中访问静态成员可以省略类名不写**

```java

public class User {
    public static int count = 0;
    public User(){
        // User.count++; 等同与count++ 同一个类中访问静态成员可以省略类名不写
        count++;
    }
}

```

**成员方法的分类：**

- 静态方法：有static修饰的成员方法，属于类

  `类名.静态变量` 推荐使用，`对象名.静态变量` 可以但是不推荐使用。

- 实例方法：无static修饰的成员方法，属于对象。

如果这个方法只是为了做一个功能且不需要访问对象的数据，这个方法直接定义为静态方法。

如果这个方法是对象的行为，需要访问对象的数据，这个方法必须定义为实例方法。

工具类没有创建对象的需求，建议将工具类的构造器进行私有。

**注意事项：**

- 静态方法中可以直接访问静态成员，不可以直接访问实例成员。
- 实例方法中既可以直接访问静态成员，也可以直接访问实例成员。
- 实例方法中可以出现this关键字，静态方法中不可以出现this关键字。

## 封装

面向对象的三大特征：封装、继承、多态。

类就是一种封装

封装的设计要求：**合理隐藏、合理暴露。**

如何隐藏：使用private 关键字（私有，隐藏）修饰成员变量，就只能在本类中直接被访问，其他任何地方不能直接访问。

如何暴露：使用public修饰（公开）的get和set方法合理暴露成员变量的取值和赋值

## 继承

什么是**继承？**Java中提供了一个关键字extends，用这个关键字，可以让一个类和另一个类建立起父子关系。

```java
// A类称为父类（基类 或 超类）
// B类称为子类（派生类）
public class B extends A {
}
```

**子类可以继承什么？**

- 子类能继承父类的非私有成员（成员变量、成员方法）

**继承后对象的创建**

- 子类的对象是由子类、父类共同完成的。

**继承的好处？**

代码复用、减少冗余代码

**继承的特点？**

- 单继承 —— Java是单继承模式：一个类只能继承一个直接父类。
- 多层继承 —— Java不支持多继承，但支持多层继承。A继承B，B又继承C
- 祖宗类 —— Java中所有的类都是Object类的子类

  Java中所有的类，要么直接继承了Object，要么默认继承了Object，要么间接继承了Object。因此，Object是所有类的祖宗类。

- 就近原则 —— 优先访问自己类中，自己类中没有才会访问父类。

  如果子父类中，出现了重名的成员，会优先使用子类的，如果此时一定要在子类中使用父类的怎么办？

  可以通过super关键字，指定访问父类的成员。`super.父类成员变量/父类成员方法`


### 子类构造器特点

- 子类的全部构造器，必须会先调用父类的构造器，再执行自己。

  默认情况下，子类全部构造器的第一行代码都是`super()` ，（写不写都有），他会调用父类的无参数构造器。

  如果父类没有无参数构造器，则我们必须在子类构造器的第一行手写`super(…)` ,指定调用父类的有参数构造器。


**this调用兄弟构造器**

```java
public class Student {
    private String name;
    private int age;
    private double chinese;
    private double math;
    
    public Student(double math, double chinese, int age) {
        // 通过this调用兄弟构造器
        this(math,chinese,age, "张三");
    }

    public Student(double math, double chinese, int age, String name) {
        this.math = math;
        this.chinese = chinese;
        this.age = age;
        this.name = name;
    }

    // getter 和 setter ...

}
```

**this和super必须卸载构造器的第一行，并且两者不能同时出现。**

### 方法重写

当子类觉得父类中某个方法不好用，或者无法满足自己的需求时，子类可以重写一个方法名称、参数列表一样的方法，去覆盖父类的这个方法，这就是方法重写。

```java
class Cat extends Animal{
    @Override // 方法重写的校验注解（标志）要求方法名称和形参列表必须和被重写方法一致，否则会报错,更安全，可读性高，更优雅
    public void cry() {
        System.out.println("喵喵喵");
    }
}
class Animal{
    public void cry(){
        System.out.println("动物会叫");
    }
}
```

**记得使用@override用来标志方法重写。**

**方法重写的其他注意事项：**

- 子类重写父类方法时，访问权限必须大于或者等于父类该方法的权限（public > protected > 缺省）
- 重写的方法返回值类型，必须与被重写方法的返回值类型一样，或者范围更小。
- 私有方法、静态方法不能被重写，如果重写会报错的。因为静态方法属于类自己的。

**方法重写在开发中的常见应用场景：**

- 子类重写Object类的toString()方法，以便返回对象的内容。Object.toString()会返回对象的地址信息。

  直接输出对象，默认会调用Object的toString方法（可以省略不写toSring的代码），
  返回地址信息。

  所以开发中一般会重写Object.toString方法，以便输出对象时，默认就近调用子类重写的toString方法返回对象的内容。

    ```java
    Student s = new Student("张三",18,"男");
    // System.out.println(s); // 等同于 System.out.println(s.toString());
    // 直接输出对象，默认会调用Object的toString方法（可以省略不写toSring的代码），
    // 返回地址信息
    // 所以开发中一般会重写Object.toString方法，以便输出对象时，默认就近调用子类
    // 重写的toString方法返回对象的内容
    ```


## 多态

**什么是多态？**

多态是在**继承/实现**情况下的一种现象，表现为：对象多态、行为多态。

**多态的前提？**

- 有继承/实现关系
- 存在父类引用子类对象
- 存在方法重写

**多态的一个注意事项：**

多态是对象、行为的多态，Java中的属性（成员变量）不谈多态。

方法： 编译看左边，运行看右边

属性： 编译看左边，运行也看左边

```java
 public class TestDuoTaiDemo1 {
    public static void main(String[] args) {
        Animal a1 = new Wolf();
        a1.run(); // 方法： 编译看左边，运行看右边
        // 狼在跑
        System.out.println(a1.name); // 成员变量：编译看左边，运行也看左边
        // 动物

        Animal a2 = new WuGui();
        a2.run();
        System.out.println(a2.name);
    }
}

```

```java
public class WuGui extends Animal{
    String name ="乌龟";
    @Override
    public void run(){
        System.out.println("乌龟爬");
    }
}

```

```java
public class Animal {
    String name ="动物";
    public void run(){
        System.out.println("动物会跑...");
    }
}
```

```java
public class Wolf extends Animal{
    String name ="狼";

    @Override
    public void run() {
        System.out.println("狼在跑");
    }
}
```

**多态的优点？**

- 在多态形式下，右边对象（比如Wolf）是解耦合的，更便于扩展和维护。
- 定义方法时，使用父类类型的形参，可以接收一切子类对象，扩展性更强，更便利。

**多态的问题？**

多态下不能使用子类的独有功能。

```java
public class TestDuoTaiDemo1 {
    public static void main(String[] args) {
        Animal a1 = new Wolf();
        a1.run(); // 方法： 编译看左边，运行看右边
        // 狼在跑
        System.out.println(a1.name); // 成员变量：编译看左边，运行也看左边
        // 动物

        Animal a2 = new WuGui();
        a2.run();
        System.out.println(a2.name);

        Wolf a3 = new Wolf();
    }

    // Animal 形参可以接收 Wolf还有WuGui,即可以接收 a1 a2 a3
    public  static  void  go(Animal a){
        a.run();
    }
}
```

### 多态下的类型转换

- 自动类型转换：父类 变量名 = new 子类();
- 强制类型转换：子类 变量名 = （子类）父类变量

**强制类型转换的一个注意事项：**

- 存在**继承/实现**关系就可以在编译阶段进行强制类型转换，编译阶段不会报错。
- 运行时，如果发现对象的真实类型与强转后的类型不同，就会报**类型转换异常（classcastException）**的错误出来

    ```java
    People p = new Teacher();
    Student s = (Student) p;// java.lang.ClassCastException
    // 编译时不会报错，运行时会报错
    ```


**强转前，Java建议：**

使用instanceof关键字，判断当前对象的真实类型，再进行强制转换

比如**`p instanceof Student`**

## lombok技术

首先输入@Data然后alt + enter 会有一个**Add Lombok to classpath，**自动下载这个依赖。

**然后更改setting配置让其生效：**

Build,Execution,Deployment > Complier > Annotation Processors > Enable Annotation Processing (勾选上)就可以了。

lombok技术可以实现为类自动添加gettter、setter方法，无参数构造器、toString方法等

- `@Data` 注解可以自动生成getter、setter方法、无参数构造器、toString方法等
- `@NoArgsConstructor` 可以自动生成无参数构造器
- `@AllArgsConstructor` 可以自动生成全参数构造器

## 权限修饰符

就是用来限制类中的成员（成员变量、成员方法、构造器）能够被访问的范围。

- private —— 只能本类
- 缺省 —— 本类、同一个包中的类
- protected —— 本类、同一个包中的类、子孙类中
- public —— 任意位置

private < 缺省 < protected < public

## final关键字

final管家逆子是最终的意思，可以修饰：类、变量、方法。

- 修饰类：该类被称为最终类，特点是不能被继承了。
- 修饰方法：该方法被称为最终方法，特点是不能被重写了。
- 修饰变量：该变量有且仅能被赋值一次。

  变量有哪些？

    - 成员变量
        - 静态成员变量

          final修饰静态变量，这个变量今后被称为常量，可以记住一个固定值，并且程序中不能修改了，通常这个值作为系统的配置信息。

          常量的名称，建议全部大写，过个单词用下划线链接。

        - 实例成员变量

          final修饰实例变量，一般没有意思，因为改不了了。

    - 局部变量

**final修饰变量的注意事项**

- final修饰基本类型的变量，变量存储的**数据**不能被改变。
- final修饰引用类型的变量，变量存储的**地址**不能被改变，但地址所指向对象的内容是可以被改变的。

### 常量

使用final static修饰的成员变量被称为常量。

**作用：**常用于记录系统的配置信息。

**常量名命名规范：**建议使用大写英文字母，多个单词使用下划线连接起来。

**使用常量记录系统配置信息的优势，以及执行原理：**

- 代码可读性更好，可维护性也更好。
- 程序编译后，常量会被“宏替换”：出现常量的地方全部会被替换成其记住的字面量，这样可以保证使用常量和直接用字面量的性能是一样的。

## 设计模式——单例设计模式

一个问题通常有n种解法，其中肯定 有一种解法是最优的，这个最优的解法被人总结出来了，称之为**设计模式**。

设计模式有20多种，对应20多种软件开发中会遇到的问题。

**关于设计模式，主要学什么？**

- 解决什么问题？
- 怎么写？

### 单例设计模式

**作用：**确保某个类只能创建一个对象。

#### 饿汉式单例

拿对象时，对象早就创建好了

**写法，实现步骤：**

- 把类的构造器私有。
- 定义一个类变量记住类的一个对象。
- 定义一个类方法，返回对象。

```java
// 饿汉式单例： 拿对象时，对象早就创建好了
// 设计成单例设计模式
public class A {
    // 2 定义一个静态变量，用于记录本类的唯一对象
    // 静态变量只加载一份
    // public static final A a = new A(); // 做法一：可以设置成常量，外部不能通过A.a = XX 修改
    private static A a = new A();  // 做法二：私有化
    //1 私有化构造器：确保单例类对外不能被创建太多对象，单例才有可能性
    private A() {
    }
    public static A getInstance() {
        return a;
    }

}
```

#### 懒汉式单例

用对象时，才开始创建对象

**写法，实现步骤：**

- 把类的构造器私有。
- 定义一个静态变量用于存储对象。
- 提供一个静态方法，保证返回的是同一个对象。

```java
// 设计成单例设计模式
// 懒汉式单例： 用对象时，才开始创建对象
public class B {
    // 2 定义一个静态变量，用于记录本类的唯一对象
    // 静态变量只加载一份
    private static B b;  // 做法二：私有化
    //1 私有化构造器：确保单例类对外不能被创建太多对象，单例才有可能性
    private B() {
    }
    // 真正需要对象时才开始创建对象
    public static B getInstance() {
        if(b == null){
            b = new B();
        }
        System.out.println(b);
        return b;
    }

}
```

## 枚举类

枚举是一种特殊类。

**枚举类写法：**

```text
修饰符 enum 枚举类名{
	名称1，名称2...
	其他成员...
}
```

**枚举类特点：**

- 枚举类中的第一行，只能写枚举类的对象名称，且要用逗号隔开。这些名称，本质是常量，每个常量都记录了枚举类的一个对象。
- 枚举都是最终类，不可以被继承，枚举类都是继承java.lang.Enum类的。
- 枚举类的构造器都是私有的（写不写都只能是私有的），因此，枚举类对外不能创建对象。
- 编译器为枚举类新增了几个方法，比如values、valueOf

**注意：**

- Enum类重写了toString方法，返回对象名

**源文件**

```java
public enum A {
    X,Y,Z;
}
```

```java
public class Test {
    public static void main(String[] args) {
        A a1 = A.X;
        System.out.println(a1);// X  等同于a1.toString() Enum类重写了toString方法，返回对象名
        System.out.println(a1.toString()); // X
        System.out.println(a1.name()); // X
        System.out.println(a1.ordinal()); // 0 获取索引
    }
}
```

反编译class后的文件内容

```java
// Compiled from "A.java"
public final class A extends java.lang.Enum<A> {
  public static final A X;
  public static final A Y;
  public static final A Z;
  private A() {}
  public static A[] values();
  public static A valueOf(java.lang.String);
  static {}
}
```

**枚举类的常见应用场景：**

- 枚举类很适合做信息分类和标志。

## 抽象类

在Java中有一个关键字叫：**abstract**，他就是抽象的意思，他可以修饰**类、成员方法**。

- abstract修饰类，这个类就是抽象类。
- abstract修饰方法，这个方法就是抽象方法。

  抽象方法必须abstract修饰，只有方法签名，不能有方法体。

    ```java
    public abstract class 类名{
    	public abstract void test(); // 不能有花括号 方法体
    }
    ```


**抽象类的注意事项、特点：**

- 抽象类中不一定要有抽象方法，有抽象方法的类必须是抽象类。
- 类有的成员：成员变量、方法、构造器、抽象类都可以有。
- 抽象类最主要的特点是：抽象类不能创建对象，仅作为一种特殊的父类，让子类继承并实现。
- 一个类继承抽象类，必须重写完抽象类的全部抽象方法，否则这个类也必须定义成抽象类

**使用抽象类的好处：**

- 父类知道每个子类都要做某个行为，但每个子类要做的情况情况不一样，父类就定义成抽象方法，交给子类去重写实现， **我们设计这样的抽象类，就是为了更好的支持多态。**

## 设计模式 —— 模版方法

基本实现使用抽象类

- 提供一个方法作为完成某类功能的模版，模版方法封装了每个实现步骤，但允许子类提供特定步骤的实现。
- 模版方法设计模式可以：提高代码复用，并简化子类设计。

**实现方法：**

- 定义一个抽象类
- 在里面定义2个方法
    - 一个是模版方法：把共同的实现步骤放里面去
    - 一个是抽象方法：不确定的实现步骤，交给具体的子类来完成。

**建议使用final关键字修饰模版方法，为什么？**

- 模版方法是给子类直接使用的，不能被子类重写。
- 一旦子类重写了模版方法，模版方法就失效了。

## 接口

Java提供了一个关键字interface定义出接口。

**JDK8之前接口中只能写常量和抽象方法。**

- 常量：接口中定义常量可以省略public static final不写，默认会加上去
- 抽象方法：接口中定义抽象方法可以省略public abstract不写，默认会加上去
- 接口不能创建对象。
- 接口是用来被类实现（implements）的，实现接口的类称为实现类，一个类可以同时实现多个接口。

  **实现类实现多个接口，必须重写完全部接口的全部抽象方法，否则这个类必须定义成抽象类。**


```text
修饰符 class 实现类类名 implements 接口1，接口2，接口3...{
	// 实现类实现多个接口，必须重写完全部接口的全部抽象方法，否则这个类必须定义成抽象类。
}
```

```text
public interface 接口名{
	// 成员变量（常量）
	// 成员方法 （抽象方法）
}
```

**接口的好处？**

- 弥补了类单继承的不足，使类的角色更多，功能更强大。
- 让程序可以面向接口编程，这样程序员就可以灵活方便的切换各种业务实现（更利于程序的解耦合）。

**JDK8开始，接口新增了三种形式的方法：**

- 默认方法（实例方法）：使用defalut修饰，默认会被加上public修饰。

  **如何调用？**使用接口的实现类的对象来调用

- 私有方法：**JDK9开始才支持，**

  **如何调用？**使用接口中的其他实例方法来调用它

- 静态方法（类方法）：使用static修饰，默认会被加上public修饰

  **注意：**只能用接口名来调用，实现类也不行。


**接口注意事项：**

- 接口与接口可以多继承，一个接口可以同时继承多个接口
    - 类与类：单继承，一个类只能继承一个直接父类
    - 类与接口：多实现，一个类可以同时实现多个接口
    - 接口与接口：多继承，一个接口可以同时继承多个接口
- 一个接口继承多个接口，如果多个接口中存在方法签名相同返回值类型不同的冲突，则此时不支持多继承，也不支持多实现
    - **签名完全相同、返回相同**：支持多继承/多实现，不冲突。
    - **签名相同但返回值不同**：Java 本身不允许（与继承几个接口无关），接口/类都会报错。
    - **签名不同**：构成重载，支持多继承/多实现。
    - **同签名且都是 default 方法**：才需要子接口或实现类重写消歧。
- 一个类继承了父类，又同时实现了接口，如果父类中和接口中有同名的默认方法，实现类会优先用父类的。
- 一个类实现了多个接口，如果多个接口中存在同名的默认方法，可以不冲突，这个类重写该方法即可。

## 抽象类和接口区别

**相同点：**

- 都是抽象形式，都可以有抽象方法，都不能创建对象。
- 都是派生子类形式：抽象类是被子类继承使用，接口是被实现类实现。
- 一个类继承抽象类或者实现接口，都必须重写完他们的抽象方法，否则自己要称为抽象类或者报错。
- 都能支持多态，都能够实现解耦合。

**不同点：**

- 抽象类中可以定义类的全部普通成员，接口中只能定义常量，抽象方法（JDK8新增的三种方式）。
- 抽象类只能被类单继承，接口可以被类多实现。
- 一个类继承抽象类就不能再继承其他类，一个类实现了接口（还可以继承其他类或实现其他接口）。
- 抽象类体现模版思想：更利于做父类，实现代码复用性。
- 接口更适合做功能的解耦合：解耦合性更强，更灵活。

## 代码块

代码块是类的5大成分之一（成员变量、构造器、方法、代码块、内部类）

**代码块分为2种：**

- 静态代码块：

  格式：`static{}`

  **特点：**有static修饰，属于类，与类一起优先加载，类加载时自动执行，由于类只会加载一次，所以静态代码块也只会执行一次。

  作用：完成类的初始化，例如：对静态变量的初始化赋值。

- 实例代码块：

  格式：`{}`

  **特点：**每次创建对象时，执行实例代码块，并在构造器前执行。

  **作用：**和构造器一样，都是用来完成对象初始化的，例如：对实例变量进行初始化赋值。


## 内部类

内部类是类的5大成分之一（成员变量、构造器、方法、代码块、内部类）

如果一个类定义在另一个类的内部，这个类就是内部类。

**场景：**当一个类的内部，包含了一个完整的事物，且这个事物没有必要单独设计时，就可以把这个事物设计成内部类。

**内部类分为：**

- 成员内部类
- 静态内部类
- 局部内部类
- 匿名内部类

### **成员内部类**

就是类中的一个普通成员，类似于普通的成员变量、成员方法。

成员内部类：无static修饰，属于外部类的对象持有的。

**成员内部类访问外部类成员的特点：**

- 成员内部类中可以直接访问外部类的静态成员（静态变量和静态方法），也可以直接访问外部类的实例成员。
- 成员内部类的实例方法中，可以直接拿到当前寄生的外部类对象：`外部类名.this`

**使用：**`外部类名称.内部类名称 对象名 = new 外部类名称().new 内部类名称()`

```css
public class Outer{
  // 成员内部类
	public class Inner{
	
	}
}

// 使用
Outer.Inner oi = new Outer().new Inner();
```

```java
public class Outer {
    public static String name = "zhangsan";
    public String remark = "备忘录";

    public void test() {
        System.out.println("Outer 的静态方法test");
    }

    public void run() {
        System.out.println("Outer 的实例方法run");
    }

    public class Inner {
        private String password;
        public String name="lisi";

        public Inner() {
        }

        public Inner(String password) {
            this.password = password;
        }

        public void show() {
            System.out.println("Inner show");
            System.out.println("Outer name:" + Outer.name);
            System.out.println("Inner name:" + name);
            System.out.println("Outer remark:" + remark);
            System.out.println(this); // this 当前对象
            System.out.println(Outer.this);// 寄生的外部对象
        }
        public void setPassword(String password) {
            this.password = password;
        }
        public String getPassword() {
            return password;
        }
    }
}

```

### 静态内部类

有static修饰的内部类，属于外部类自己持有。

使用：`外部类名.内部类名 对象名 = new 外部类.内部类()`

**静态内部类访问外部类成员的特点：**

- 静态类中可以直接访问外部类的静态成员
- 静态内部本垒中不可以直接访问外部类的实例成员

```java
public class Outer{
	// 静态内部类
	public static class Inner{
		
	}
}

// 使用
Outer.Inner oi = new Outer.Inner()
```

### 局部内部类

局部内部类是定义在方法中、代码块、构造器等执行体中。

很鸡肋，几乎不使用。

```java
public class Test{
	public static void main(String[] args){
		public static void go(){
			class A{
				
			}
			
			abstract class B{
			
			}
			
			interface c{
			
			}
				
		}
	}
}
```

### 匿名内部类

是一种特殊的局部内部类。

所谓匿名：指的是程序员不需要为这个类声明名字，默认有个隐藏的名字。

```text
new 类或接口(参数值...){
	类体(一般是方法重写)
}
```

```java
new Animal(){
	@override
	public void cry(){
	
	}
}
```

**特点：**匿名内部类本质是一个子类，并会立即创建出一个子类对象。

**作用：**用于更方便的创建一个子类对象。

匿名内部类实际上是有名字的：外部类名$编号.class

**匿名内部类在开发中的常见形式：**

- 通常可以做为一个对象参数传送给方法。

**匿名内部类在开发中的真实使用场景示例：**

- 调用别人提供的方法实现需求时，这个方法正好可以让我们传输一个匿名内部类对象给其使用。

  多数情况下，开发中不是我们主动要去写匿名内部类，而是用别人的功能的时候，别人可以让我们写一个匿名内部类

    ```java
    // 创建一个登录窗口，窗口上只有一个按钮
      JFrame win = new JFrame("登录窗口");
      win.setSize(300, 200);
      win.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
      win.setLocationRelativeTo(null);
    
      JPanel panel = new JPanel();
      win.add(panel);
    
      JButton btn = new JButton("登录");
      panel.add(btn);
    
      // java要求必须给这个按钮添加一个点击事件监听对喜庆，这样就可以监听用户的点击操作，就可以做出反应
      btn.addActionListener(new ActionListener() {
          @Override
          public void actionPerformed(ActionEvent e) {
              System.out.println("登录成功");
          }
      });
      win.setVisible(true);
    ```

    ```java
    Student[] students = new Student[6];
    students[0] = new Student("张三", 18, 1.75, "男");
    students[1] = new Student("李四", 18, 1.90, "男");
    students[2] = new Student("王五", 15, 1.75, "女");
    students[3] = new Student("赵六", 18, 1.80, "男");
    students[4] = new Student("孙七", 20, 1.60, "女");
    students[5] = new Student("周八", 18, 1.75, "男");
    // Arrays.sort(students, (s1, s2) -> s1.getAge() - s2.getAge());
    Arrays.sort(students, new Comparator<Student>() {
        @Override
        public int compare(Student o1, Student o2) {
            return o1.getAge() - o2.getAge();
        }
    });
    ```


## 函数式编程

使用Lambda函数替代某些匿名内部类对象，从而让程序代码更简洁，可读性更好。

**Lambda表达式**

- JDK8开始新增的一种语法形式，它表示函数。
- 可以用于替代某些**匿名内部类对象，**从而让程序更简洁，可读性更好。
- Lambda并不是可以简化全部的匿名内部类，Lambda只能简化函数式接口的匿名内部类。

**注意：Lambda表达式只能替代函数式接口的匿名内部类。**

**什么是函数式接口？**

- 有且仅有 一个抽象方法的接口。

```text
(被重写方法的形参列表)->{
	被重写方法的方法体代码
}
```

```java
@FunctionalInterface // 声明函数式接口的注解 如果有两个抽象方法会报错
interface Swim{
    void swimming();
}
```

**Lambda表达式的省略规则：**

**作用：**用于进一步简化Lambda表达式的写法。

**具体规则：**

- 参数类型全部可以省略不写。
- 如果只有一个参数，参数类型省略的同时`()` 也可以省略，但多个参数不能省略`()` 。
- 如果Lambda表达式中只有一行代码，大括号可以不写，同时要省略分号，如果这行代码是return语句，也必须去掉return。

### 静态方法引用

`类名::静态方法`

**使用场景：**

如果某个Lambda表达式里只是调用一个静态方法，并且`→` 前后参数的形式一致，就可以使用静态方法 引用。

```java
public class Test4 {
    public static void main(String[] args) {
        Student[] students = new Student[6];
        students[0] = new Student("张三", 18, 1.75, "男");
        students[1] = new Student("李四", 18, 1.90, "男");
        students[2] = new Student("王五", 15, 1.75, "女");
        students[3] = new Student("赵六", 18, 1.80, "男");
        students[4] = new Student("孙七", 20, 1.60, "女");
        students[5] = new Student("周八", 18, 1.75, "男");
	       
        Arrays.sort(students, new Comparator<Student>() {
            @Override
            public int compare(Student o1, Student o2) {
                return o1.getAge() - o2.getAge();
            }
        });
        
        Arrays.sort(students, (s1, s2) -> s1.getAge() - s2.getAge());
        
        // 前后参数一致都是o1,o2，并且只是调用一个静态方法 ，所以可以使用静态方法引用简写 类名::静态方法
        Arrays.sort(students, (o1, o2) -> Student.compareByAge(o1, o2));
        // 静态方法引用
        Arrays.sort(students,Student::compareByAge);

        for (int i = 0; i < students.length; i++) {
            System.out.println(students[i]);
        }
    }
}
```

**Student类：**

```java
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class Student {
    private String name;
    private int age;
    private double height;
    private String sex;
    //  静态方法
    public static int compareByAge(Student o1,Student o2){
        return o1.getAge() - o2.getAge();
    }
   
}
```

### 静态方法引用

`对象名::实例方法`

**使用场景：**

如果某个Lambda表达式里只是通过对象名称调用一个实例方法，并且`→` 前后参数的形式一致，就可以使用实例方法引用。

```java
public class Test4 {
    public static void main(String[] args) {
        Student[] students = new Student[6];
        students[0] = new Student("张三", 18, 1.75, "男");
        students[1] = new Student("李四", 18, 1.90, "男");
        students[2] = new Student("王五", 15, 1.75, "女");
        students[3] = new Student("赵六", 18, 1.80, "男");
        students[4] = new Student("孙七", 20, 1.60, "女");
        students[5] = new Student("周八", 18, 1.75, "男");
        // 前后参数一致都是o1,o2，并且只是调用一个实例方法 ，所以可以使用实例方法引用简写 对象名::实例方法

        Student t = new Student();
        Arrays.sort(students, (o1, o2) -> t.compareByHeight(o1, o2));
        Arrays.sort(students, t::compareByHeight);

        for (int i = 0; i < students.length; i++) {
            System.out.println(students[i]);
        }
    }
}

```

**Student类**

```java
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class Student 
    private String name;
    private int age;
    private double height;
    private String sex;

    public int compareByHeight(Student o1,Student o2){
        return Double.compare(o1.getHeight(), o2.getHeight());
    }

```

### 特定类的方法引用

`特定类的名称::方法`

**使用场景：**

如果某个Lambda表达式只是调用一个特定类型的**实例方法，**并且前面参数列表中的第一个参数是作为方法的主调，后面的所有参数都是作为该实例方法的入参的，则此时就可以使用特定类型的方法引用。

```java
public class Test5 {
    public static void main(String[] args) {
        String[] names = {"Tom","Jerry","Bobi","曹操","Mike","angela","Dlei","Jack","Rose","Andy","caocao"};
        // 忽略大小写进行排序
        // Arrays.sort(names, new Comparator<String>() {
        //     @Override
        //     public int compare(String o1, String o2) {
        //         return o1.compareToIgnoreCase(o2);
        //     }
        // });
        Arrays.sort(names, (String o1, String o2) -> o1.compareToIgnoreCase(o2));

        Arrays.sort(names, String::compareToIgnoreCase);

        System.out.println(Arrays.toString(names));
    }
}
```

### 构造器引用

`类名::new`

**使用场景：**

如果某个Lambda表达式里只是在创建对象，并且`→`前后参数情况一致，就可以使用构造器引用。
```java
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

public class Test6 {
    public static void main(String[] args) {
        // 构造器引用
        // 创建了接口的匿名内部类对象
        // CarFactory cf = new CarFactory() {
        //     @Override
        //     public Car getCar(String name) {
        //         return new Car(name);
        //     }
        // };

        // CarFactory cf = name -> new Car(name); // 构造器引用
        CarFactory cf = Car::new;
        Car c1 = cf.getCar("宝马"); // 等价与 Car c1 = new Car("宝马");
        System.out.println(c1);

    }
}

@FunctionalInterface
interface CarFactory {
    Car getCar(String name);
}

@Data
@NoArgsConstructor
@AllArgsConstructor
class Car {
    private String name;
}
```

## String类

String类是Java中非常常用的一个类，它提供了许多方法来操作字符串。以下是一些常用的方法：

### String创建字符串对象的方式
> 推荐使用字符串常量创建，因为字符串常量创建的字符串对象会存储在字符串常量池中，且相同内容的字符串只存储一份，可以节省内存空间。
> 通过new方式创建字符串对象，每new一次都会产生一个行的对象放在堆内存中。
- 方式一：使用字符串常量创建
  ```java
    String str1 = "Hello, World!";
  ```
- 方式二：使用new关键字创建,调用String类的构造初始化字符串对象
  ```java
      String str2 = new String("Hello, World!");
    
  ```
字符串对象的内容比较，千万不要用 == 默认比较地址，字符串对象内容一样时，地址不一定一样，应该用equals方法
### 常用方法
- `public int length()`：返回字符串的长度
- `public char charAt(int index)`：返回指定索引处的字符
- `public char charAt(int index)`：返回指定索引处的字符
- `public int length()`：返回字符串的长度
- `public String substring(int beginIndex, int endIndex)`：返回从beginIndex到endIndex的子字符串
- `public String concat(String str)`：将指定字符串连接到此字符串的末尾
- `public String replace(char oldChar, char newChar)`：返回一个新字符串，它是此字符串的调用者，其中所有出现的oldChar都被替换为newChar
- `public boolean equals(Object anObject)`：比较两个字符串是否相等
- `public boolean equalsIgnoreCase(String anotherString)`：比较两个字符串是否相等，忽略大小写
- `public boolean isEmpty()`：判断字符串是否为空
- `public String trim()`：返回一个新字符串，它是此字符串的调用者，删除前导和尾随空格
- `public String[] split(String regex)`：根据指定的正则表达式将字符串分割成子字符串，并返回一个包含这些子字符串的数组

## 集合
数组定义完成并启动后，长度就固定了。
集合是一种容器，用来装数据的，类似与数组，但集合的长度是可变的。
集合有很多种，常用的有ArrayList、LinkedList、HashMap、HashSet等。
还有Set、HashSet、TreeSet、LinkedHashSet、Map、HashMap、TreeMap、LinkedHashMap、List、ArrayList、LinkedList等。

### ArrayList
ArrayList是一个动态数组，可以动态添加和删除元素。
**常用方法**
- `public boolean add(E e)`：将指定元素添加到列表的末尾
- `public void add(int index, E element)`：在列表的指定位置插入指定元素
- `public E get(int index)`：返回列表中指定位置的元素
- `public E remove(int index)`：移除列表中指定位置的元素,返回被删除的元素
- `public boolean remove(Object o)`：移除列表中第一个出现的指定元素，返回是否删除成功
- `public int size()`：返回列表中元素的数量
- `public E set(int index, E element)`：用指定元素替换列表中指定位置的元素，返回被替换的元素

## GUI图形用户界面
GUI（Graphical User Interface）图形用户界面，是一种用于与计算机进行交互的界面，通过图形元素和控件实现人机交互。
Java提供了Swing和AWT两个包，用于创建GUI图形用户界面。Swing是基于Java的AWT包开发的，提供了更多的组件和更好的外观。
- AWT
  -提供了一组原生的GUI组件，依赖与操作系统的本地窗口系统
- Swing
  - 基于AWT，提供了更丰富的GUI组件，轻量级组件
  - 提供了一组跨平台的GUI组件，不依赖于操作系统的本地窗口系统
**常用的Swing组件：**
- JFrame:窗口
- JPanel:面板
- JButton:按钮
- JTextField:文本框
- JTextArea:文本区域
- JComboBox:下拉列表
- JCheckBox:复选框
- JRadioButton:单选按钮
- JMenuBar:菜单栏
- JMenu:菜单
- JMenuItem:菜单项


### 什么是布局管理器？

布局管理器（Layout Manager）是Java Swing中用于控制容器中组件排列和大小的对象。它们决定了组件在容器中的布局方式，避免了手动设置每个组件的位置和大小，从而简化了GUI设计过程。

**常见的布局管理器**
布局管理器它们可以决定组件在容器中的布局方式，避免了手动设置每个组件的位置和大小，从而简化了GUI设计过程。
- FlowLayout : 水平布局
- BorderLayout : 方向布局
- GridLayout : 网格布局
- BoxLayout : 方位

#### FlowLayout

- **简介**: FlowLayout 是最简单的布局管理器，它按水平方向从左到右排列组件，当一行排满时，自动换到下一行。

- **特点**

  - 默认居中对齐，可以设置为左对齐或右对齐。
  - 适用于需要简单排列的场景。

- **代码示例**

  ```java
  import java.awt.*;
  
  public class FlowLayoutExample {
      public static void main(String[] args) {
          JFrame frame = new JFrame("FlowLayout Example");
          frame.setSize(400, 300);
          frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
  
          frame.setLayout(new FlowLayout());
  
          frame.add(new JButton("Button 1"));
          frame.add(new JButton("Button 2"));
          frame.add(new JButton("Button 3"));
          frame.add(new JButton("Button 4"));
          frame.add(new JButton("Button 5"));
  
          frame.setVisible(true);
      }
  }
  ```

#### BorderLayout

- **简介**: BorderLayout 将容器划分为五个区域：东、南、西、北和中（East, South, West, North, Center）。每个区域只能添加一个组件，未添加组件的区域保持空白。

- **特点**

  - 适用于需要在特定区域布局组件的场景。
  - 中间区域会占据所有剩余的空间。

- **代码示例**

  ```java
  import java.awt.*;
  
  public class BorderLayoutExample {
      public static void main(String[] args) {
          JFrame frame = new JFrame("BorderLayout Example");
          frame.setSize(400, 300);
          frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
  
          frame.setLayout(new BorderLayout());
  
          frame.add(new JButton("North"), BorderLayout.NORTH);
          frame.add(new JButton("South"), BorderLayout.SOUTH);
          frame.add(new JButton("East"), BorderLayout.EAST);
          frame.add(new JButton("West"), BorderLayout.WEST);
          frame.add(new JButton("Center"), BorderLayout.CENTER);
  
          frame.setVisible(true);
      }
  }
  ```

#### GridLayout

- **简介**: GridLayout 将容器划分为等大小的网格，每个网格中可以添加一个组件，所有组件大小相同。

- **特点**

  - 适用于需要均匀排列组件的场景。
  - 行和列的数量可以指定。

- **代码示例**

  ```java
  java复制代码import javax.swing.*;
  import java.awt.*;
  
  public class GridLayoutExample {
      public static void main(String[] args) {
          JFrame frame = new JFrame("GridLayout Example");
          frame.setSize(400, 300);
          frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
  
          frame.setLayout(new GridLayout(2, 3)); // 2行3列的网格
  
          frame.add(new JButton("Button 1"));
          frame.add(new JButton("Button 2"));
          frame.add(new JButton("Button 3"));
          frame.add(new JButton("Button 4"));
          frame.add(new JButton("Button 5"));
          frame.add(new JButton("Button 6"));
  
          frame.setVisible(true);
      }
  }
  ```

#### BoxLayout

- **简介**: BoxLayout 能够沿着单一轴线（X轴或Y轴）排列组件。可以创建水平（X轴）或垂直（Y轴）排列的布局。

- **特点**

  - 适用于需要沿单一方向排列组件的场景。
  - 可以通过添加垂直或水平间隔（Glue、Strut）来调整组件间距。

- **代码示例**

  ```java
  import java.awt.*;
  
  public class BoxLayoutExample {
      public static void main(String[] args) {
          JFrame frame = new JFrame("BoxLayout Example");
          frame.setSize(400, 300);
          frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
  
          JPanel panel = new JPanel();
          panel.setLayout(new BoxLayout(panel, BoxLayout.Y_AXIS)); // 垂直排列
  
          panel.add(new JButton("Button 1"));
          panel.add(Box.createVerticalStrut(10)); // 添加垂直间隔
          panel.add(new JButton("Button 2"));
          panel.add(Box.createVerticalStrut(10));
          panel.add(new JButton("Button 3"));
          panel.add(Box.createVerticalStrut(10));
          panel.add(new JButton("Button 4"));
  
          frame.add(panel);
          frame.setVisible(true);
      }
  }
  ```

这些示例展示了布局管理器在Java Swing中的基本用法。你可以根据实际需求选择合适的布局管理器来设计你的GUI应用程序。
### 事件处理
在GUI编程中，事件的处理是通过事件监听器来完成的。
**常用的事件监听器对象**
- 点击事件监听器（ActionListener）
- 鼠标事件监听器（MouseListener）
- 键盘事件监听器（KeyListener）
**事件的几种常见写法：**
- 直接提供实现类，用于创建事件监听对象
- 直接使用匿名内部类，用于创建事件监听对象
- 自定义窗口，让窗口对象实现事件接口（一般采用这种）
**第一、二种实现：**
```java

import javax.swing.*;
import java.awt.event.ActionEvent;
import java.awt.event.ActionListener;

public class JframeDemo1 {
    public static void main(String[] args) {
        // 快速入门一下GUI Swing编程
        JFrame frame = new JFrame("登录");
        JPanel panel = new JPanel();
        frame.add(panel);

        frame.setSize(400,300);
        frame.setLocationRelativeTo(null); // 居中显示

        JButton button = new JButton("登录");
        panel.add(button);

        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);// 关闭窗口退出程序
        frame.setVisible(true);// 让窗口显示出来

        // 直接使用匿名内部类，代表事件监听对象
        // button.addActionListener(new ActionListener() {
        //     @Override
        //     public void actionPerformed(ActionEvent e) {
        //         JOptionPane.showMessageDialog(frame, "登录成功");
        //     }
        // });

        button.addActionListener(new myActionListener(frame));
    }
}

// 直接提供实现类，用于创建事件监听对象
class myActionListener implements ActionListener {
    private JFrame jf;
    public myActionListener(JFrame jf) {
        this.jf = jf;
    }
    @Override
    public void actionPerformed(ActionEvent e) {
        JOptionPane.showMessageDialog(jf, "登录成功");
    }
}

```
**第三种方法实现：**

```java

import javax.swing.*;
import java.awt.event.ActionEvent;
import java.awt.event.ActionListener;

public class JFrameDemo2 {
    public static void main(String[] args) {
        new LoginFrame();
    }
}
// 让他继承JFrame自己就称为Frame窗口，然后实现 ActionListener 接口，重写 actionPerformed 方法
// LoginFrame 不仅是窗口角色也是事件角色了
class  LoginFrame extends JFrame implements ActionListener {
    public LoginFrame() {
        this.setSize(400, 300);
        this.setTitle("登录窗口");
        this.setLocationRelativeTo(null);
        this.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        init();
        this.setVisible(true);
    }
    public void init() {
        JButton btn = new JButton("登录");
        btn.addActionListener(this); // this 指的是当前对象，即 LoginFrame 对象
        JPanel panel = new JPanel();
        panel.add(btn);
        this.add(panel);

    }
    @Override
    public void actionPerformed(ActionEvent e) {
        JO****ptionPane.showMessageDialog(this, "登录成功");
    }

}

```

