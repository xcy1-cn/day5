<template>
  <div>
    <!-- <MyTable :data="list">
      <button>删除</button>
    </MyTable>

    <MyTable :data="list2">
      <button>查看</button>
    </MyTable> -->

    <MyTable :data="list">
      <template #slot2="obj">
        <button @click="del(obj.row.id)">删除</button>
      </template>
    </MyTable>

    <MyTable :data="list2">
      <template #slot2="{row, msg}">
      <button @click="show(row)">{{msg}}</button>
      </template>
    </MyTable>
  </div>
</template>

<script>
import MyTable from './components/scope-slot/MyTable.vue';
export default {
  data() {
    return {
      list: [
        { id: 1, name: '张小花', age: 18 },
        { id: 2, name: '孙大明', age: 19 },
        { id: 3, name: '刘德忠', age: 17 },
      ],
      list2: [
        { id: 1, name: '赵小云', age: 18 },
        { id: 2, name: '刘蓓蓓', age: 19 },
        { id: 3, name: '姜肖泰', age: 17 },
      ]
    }
  },
  methods: {
    del(id) {
      console.log(id);
      this.list = this.list.filter(item => item.id !== id)
    },
    show(row) {
      // console.log(row);
      alert(`姓名：${row.name}; 年纪：${row.age}`)
    }
  },
  components: {
    MyTable
  }
}
</script>
