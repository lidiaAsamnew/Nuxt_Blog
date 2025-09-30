<template>
  <main>
    <PageHeader>
      <div class="container flex">
        <div class="w-[200px] h-[200px] relative mr-5 overflow-hidden shadow-md rounded border border-red-500">
          <img src="assets/images/chocolate.jpg" class="w-full h-full absolute object-cover"/> 
        </div>
        <div>
          <h1 class="text-4xl font-bold mb-2"> Lidia's Asam</h1>
          <p class="mb-3">
            I build SpaceX, acquired Tesla, Twitter. <br /> 
            In my free time i sh*t post on twitter.
          </p>
          <a class="btn bg-sky-500 text-sky-50 py-2 px-4 rounded inline-block hover:bg-sky-600 duration-200" href="http://twitter.com/elonmusk">lets's connect</a>
        </div>
      </div>
    </PageHeader>
    <!--blog grid start-->
    <section class="container py-16">
      <div class="grid sm:grid-cols-3 gap-5">
        <div v-for="i in 9" :key="i" class="col-span-1 shadow-lg">
          <!--blog image-->
          <div class="w-full h-[180px] relative">
            <img src="assets/images/chocolate.jpg" alt="" class="w-full h-full absolute object-cover"/>
          </div>
          <!--blog contents-->
          <div class="p-5">
            <h3 class="text-xl font-semibold mb-3">Blog Title</h3>
          <p class="text-sm mb-3">
            Duis efficitur risus a dolor iaculis dignissim. Cras ut euismod lorem. Ut auctor, erat et ullamcorper faucibus, erat magna finibus erat, a imperdiet ante turpis vel nisl. 
          </p>
          <NuxtLink to="/${i}">Read More</NuxtLink>
          </div>
        </div>
      </div>
    </section>
     <!--blog grid ends-->
  </main>
</template>
