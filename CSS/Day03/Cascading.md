1.  in the case of  inline , internal and external CSS
    --> Preference of Inline CSS is more
    Priority of Inline CSS is high

2.  Myth:- Priority --> Inline > Internal > External
    --> Order important hotah hai jo last me ayaa hai , ussi toh priority dijayengi 
    --> here ordering is important 
    for ex --> 

    CASE 1 -->
    <b>Internal</b>
    <link rel="stylesheet" href="./style.css">
    <Style>
        h1{
            background-color: orange;
        }
    </Style>
    <b>External<b>
    h1{
    background-color: aqua;
    }
    --> here h1 will have will have orange color

    CASE 2 -->
    <b>Internal</b>
     <Style>
        h1{
            background-color: orange;
        }
    </Style>
    <link rel="stylesheet" href="./style.css">
    <b>External<b>
    h1{
    background-color: aqua;
    }
    --> here h1 will have will have aqua color

3.  In The Case of ID and Class 
    --> here ordering is not the prioritization
    --> here we acknowledge the specifity
    --> so due to which , Priority --> id > class

4.  The Criteria of Ordering --> if tie , ordering is important
    example-->
         h1{
            background-color: orange;
         }
         h1{
            background-color: aqua;
         }

    --> here the color of h1 text will be aqua 

5.  !important keyword -->
    it overides all the CSS Applied 
    (it is given utmost priority)

6.  Overall Priority --> 
    0. !important
    1. inline CSS
    2. id 
    3. class
    4. tag
    5. ordering important (in case of tie)

7. an important discussion --> 
        suppose -->
        HTML
            <link rel="stylesheet" href="./style.css">
            <Style>
            h1{
                background-color: orange;
            }
            </Style>
        CSS 
            #first{
                background-color: pink;
            }

        --> here color will be pink rather orange
        --> bcoz, we are targeting the same element from  the both end
        --> so due to which in comes down to the comparison of ID v/s tag
        --> in the comparison, id stoles the crown 