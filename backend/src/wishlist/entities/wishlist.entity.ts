import { Room } from 'src/rooms/entities/room.entity';
import { User } from 'src/users/entities/user.entity';
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
  Unique,
} from 'typeorm';

@Entity('wishlists')

/**
 * Đảm bảo 1 user không thể thêm cùng 1 room nhiều lần
 */
@Unique(['userId', 'roomId'])

export class Wishlist {

  @PrimaryGeneratedColumn('uuid')
  id: string;

  // ID user
  @Column()
  userId: string;

  // @ManyToOne(() => User, (user) => user.wishlists, { onDelete: 'CASCADE' })
  // @JoinColumn({ name: 'userId' })
  // user: User;

  // // ID phòng
  // @Column()
  // roomId: string;

  // @ManyToOne(() => Room, (room) => room.wishlists, { onDelete: 'CASCADE' })
  // @JoinColumn({ name: 'roomId' })
  // room: Room;

  /**
   * Tên bộ sưu tập (collection)
   * Ví dụ: "Du lịch Hà Nội", "Phòng đẹp", "Đi với người yêu"
   */
  @Column({ nullable: true })
  collectionName: string;

  // Thời gian thêm vào wishlist
  @CreateDateColumn()
  createdAt: Date;
}